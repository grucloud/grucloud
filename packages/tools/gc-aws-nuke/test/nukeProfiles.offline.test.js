import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { before, describe, it } from "node:test";
import {
  append,
  assign,
  callProp,
  filter,
  flatMap,
  get,
  isString,
  noop,
  omit,
  pick,
  pipe,
  pluck,
  tap,
  tryCatch,
} from "riocuru";
import { nukeProfiles } from "../nukeProfiles.js";
import { startFakeAws } from "./fakeAws.js";

// Nothing is destroyed, since the tests give their own run.
const CREDENTIALS = `
[e2e-a]
aws_access_key_id = A
aws_secret_access_key = secret
[same-as-a]
aws_access_key_id = SAME
aws_secret_access_key = secret
[e2e-b]
aws_access_key_id = B
aws_secret_access_key = secret
[no-region]
aws_access_key_id = C
aws_secret_access_key = secret
[old]
aws_access_key_id = OLD
aws_secret_access_key = secret
`;

const CONFIG = `
[profile e2e-a]
region = eu-west-1
[profile same-as-a]
region = eu-west-1
[profile e2e-b]
region = eu-west-1
`;

const ACCOUNTS = {
  A: { account: "1", user: "iam::1:user/a" },
  SAME: { account: "1", user: "iam::1:user/other" },
  B: { account: "2", user: "iam::2:user/b" },
  C: { account: "3", user: "iam::3:user/c" },
  OLD: { code: "InvalidClientTokenId", message: "The token is invalid" },
};

const context = {};
const writeConfig = pipe(
  pick(["profiles"]),
  JSON.stringify,
  (text) => writeFile(context.config, text),
  () => context.config
);

// Records what each run is asked to destroy, and fails with the given error
const createRun = ({ runs, runError }) =>
  pipe(
    tap((options) => {
      runs.push(options);
    }),
    tap.if(
      () => runError,
      () => Promise.reject(Error(runError))
    )
  );

const writeText = (text) => (file) => writeFile(file, text);

const setConfigFile = (file) => {
  process.env.AWS_CONFIG_FILE = file;
};

// In another file: the AWS SDK reads each one once
const useDefaultRegion = ({ t }) =>
  pipe(
    process.env,
    get("AWS_CONFIG_FILE"),
    tap((file) => t.after(() => setConfigFile(file))),
    append(".default"),
    tap(writeText("[default]\nregion = us-east-1\n")),
    setConfigFile
  );

const errorOf = tryCatch(
  pipe(
    omit(["t", "profiles", "runs", "runError", "spy"]),
    nukeProfiles,
    () => undefined
  ),
  get("message")
);

const outputOf = pipe(
  get("log.mock.calls"),
  flatMap(get("arguments")),
  callProp("join", "\n")
);

// Runs nukeProfiles => { runs: [the options of each one], output, error }
const nuke = pipe(
  assign({ runs: () => [], config: writeConfig }),
  assign({
    run: createRun,
    log: ({ t }) => t.mock.method(console, "log", noop),
  }),
  assign({ error: errorOf }),
  assign({ output: outputOf })
);

const TARGET_A = {
  name: "aws-e2e-a-eu-west-1",
  profile: "e2e-a",
  region: "eu-west-1",
};

const TARGET_B = {
  name: "aws-e2e-b-eu-west-1",
  profile: "e2e-b",
  region: "eu-west-1",
};

const targetsOf = pluck("targets");

const assertMatch = (expected) => (actual) => assert.match(actual, expected);

const assertNoMatch = (expected) => (actual) =>
  assert.doesNotMatch(actual, expected);

describe("nukeProfiles", () => {
  before(
    pipe(
      () => ({
        accounts: ACCOUNTS,
        aws: "",
        config: CONFIG,
        credentials: CREDENTIALS,
      }),
      startFakeAws,
      (directory) => {
        context.config = path.join(directory, "config.json");
      }
    )
  );

  it("destroys in all the accounts at once, in the region of each profile", (t) =>
    pipe({ t, profiles: ["e2e-a", "e2e-b"] }, nuke, ({ runs, error }) => {
      assert.equal(error, undefined);
      assert.deepEqual(targetsOf(runs), [[TARGET_A, TARGET_B]]);
    }));

  it("gives the options to the run", (t) =>
    pipe(
      {
        t,
        profiles: ["e2e-a"],
        regions: ["us-east-1", "us-west-2"],
        includeGroups: ["EC2", "RDS"],
        includeAllResources: true,
        force: true,
      },
      nuke,
      ({ runs: [{ targets, includeGroups, includeAllResources, force }] }) => {
        assert.deepEqual(targets, [
          {
            name: "aws-e2e-a-us-east-1",
            profile: "e2e-a",
            region: "us-east-1",
          },
          {
            name: "aws-e2e-a-us-west-2",
            profile: "e2e-a",
            region: "us-west-2",
          },
        ]);
        assert.deepEqual(includeGroups, ["EC2", "RDS"]);
        assert.equal(includeAllResources, true);
        assert.equal(force, true);
      }
    ));

  it("uses one profile per account, and reports the ones which do not work", (t) =>
    pipe(
      { t, profiles: ["old", "e2e-a", "same-as-a", "no-region", "e2e-b"] },
      nuke,
      ({ runs, error, output }) => {
        assert.deepEqual(targetsOf(runs), [[TARGET_A, TARGET_B]]);
        assert.match(output, /Not using same-as-a, same account as e2e-a/);
        assert.match(output, /Skipping old: Invalid key/);
        assert.match(output, /Skipping no-region: no region is configured/);
        assert.equal(error, "2 AWS profiles are not done");
      }
    ));

  it("uses the region of the default profile when a profile has none", (t) =>
    pipe(
      { t, profiles: ["no-region"] },
      tap(useDefaultRegion),
      nuke,
      ({ runs, error }) => {
        assert.equal(error, undefined);
        assert.deepEqual(targetsOf(runs), [
          [
            {
              name: "aws-no-region-us-east-1",
              profile: "no-region",
              region: "us-east-1",
            },
          ],
        ]);
      }
    ));

  // With a terminal, more than 10 spinners at the same time show a warning of Node.js.
  // Without one, a spinner writes its text: only the check of the keys has one.
  it("finds the regions without a spinner for each profile", (t) =>
    pipe(
      { t, profiles: ["e2e-a", "e2e-b"] },
      assign({ spy: () => t.mock.method(process.stderr, "write") }),
      nuke,
      get("spy.mock.calls"),
      flatMap(get("arguments")),
      filter(isString),
      callProp("join", ""),
      tap(assertMatch(/Checking 2 AWS profiles/)),
      assertNoMatch(/get region/)
    ));

  it("does nothing when no profile works", (t) =>
    pipe({ t, profiles: ["old"] }, nuke, ({ runs, error }) => {
      assert.deepEqual(runs, []);
      assert.equal(error, "1 AWS profiles are not done");
    }));

  it("fails when the resources are not destroyed", (t) =>
    pipe(
      { t, profiles: ["e2e-a"], runError: "cannot destroy" },
      nuke,
      ({ error }) => {
        assert.equal(error, "cannot destroy");
      }
    ));

  it("refuses --profile with --config", (t) =>
    pipe(
      { t, profiles: ["e2e-a"], profile: "e2e-b" },
      nuke,
      ({ runs, error }) => {
        assert.deepEqual(runs, []);
        assert.match(error, /either --profile or --config/);
      }
    ));

  it("refuses a file without profiles", (t) =>
    pipe({ t, profiles: [] }, nuke, ({ runs, error }) => {
      assert.deepEqual(runs, []);
      assert.match(error, /"profiles" must be a list of AWS profile names/);
    }));
});

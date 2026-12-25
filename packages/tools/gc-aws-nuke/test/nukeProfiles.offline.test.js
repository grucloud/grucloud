import assert from "node:assert/strict";
import { chmod, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { before, describe, it } from "node:test";
import {
  assign,
  callProp,
  flatMap,
  get,
  noop,
  omit,
  pick,
  pipe,
  pluck,
  tap,
  tryCatch,
} from "riocuru";
import { nukeProfiles } from "../nukeProfiles.js";

// No AWS account is used: this aws command knows these profiles, and nothing is destroyed,
// since the tests give their own run.
const AWS = `#!/bin/sh
case "$*" in
  *"get region"*no-region*) exit 1;;
  *"get region"*) echo eu-west-1;;
  sts*same-as-a*) echo '{"Account":"1","Arn":"arn:aws:iam::1:user/other"}';;
  sts*old*) echo "InvalidClientTokenId" >&2; exit 254;;
  sts*no-region*) echo '{"Account":"3","Arn":"arn:aws:iam::3:user/c"}';;
  sts*e2e-a*) echo '{"Account":"1","Arn":"arn:aws:iam::1:user/a"}';;
  sts*e2e-b*) echo '{"Account":"2","Arn":"arn:aws:iam::2:user/b"}';;
  *) echo '{}';;
esac
`;

const context = {};
const PREFIX = path.join(tmpdir(), "gc-aws-nuke-");

const writeAws = pipe(
  () => mkdtemp(PREFIX),
  tap((dir) => writeFile(path.join(dir, "aws"), AWS)),
  tap((dir) => chmod(path.join(dir, "aws"), 0o755))
);

const writeConfig = pipe(
  pick(["profiles"]),
  JSON.stringify,
  (text) => writeFile(context.config, text),
  () => context.config
);

// Records the arguments of each run, and returns its result
const createRun = ({ runs, results = {} }) =>
  pipe(
    tap((args) => {
      runs.push(args);
    }),
    ([, profile]) => results[profile] ?? { code: 0 }
  );

const errorOf = tryCatch(
  pipe(
    omit(["t", "profiles", "runs", "results"]),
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

// Runs nukeProfiles, results being what the runs return: { "e2e-a": { code: 1 } }
// => { runs: [the arguments of each one], output, error }
const nuke = pipe(
  assign({ runs: () => [], config: writeConfig }),
  assign({
    run: createRun,
    log: ({ t }) => t.mock.method(console, "log", noop),
  }),
  assign({ error: errorOf }),
  assign({ output: outputOf })
);

const profilesOf = pluck(1);

describe("nukeProfiles", () => {
  before(
    pipe(writeAws, (directory) => {
      context.config = path.join(directory, "config.json");
      process.env.PATH = `${directory}:/usr/bin:/bin`;
    })
  );

  it("destroys in each account, in the region of its profile", (t) =>
    pipe(
      { t, profiles: ["e2e-a", "e2e-b"] },
      nuke,
      ({ runs, error, output }) => {
        assert.equal(error, undefined);
        assert.deepEqual(runs, [
          ["--profile", "e2e-a", "--regions", "eu-west-1"],
          ["--profile", "e2e-b", "--regions", "eu-west-1"],
        ]);
        assert.match(output, /e2e-a: done\ne2e-b: done/);
      }
    ));

  it("gives the options to each run", (t) =>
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
      ({ runs }) => {
        assert.deepEqual(runs, [
          [
            ...["--profile", "e2e-a"],
            ...["--regions", "us-east-1", "us-west-2"],
            ...["--includeGroups", "EC2", "RDS"],
            "--includeAllResources",
            "--force",
          ],
        ]);
      }
    ));

  it("uses one profile per account, and reports the ones which do not work", (t) =>
    pipe(
      { t, profiles: ["old", "e2e-a", "same-as-a", "no-region", "e2e-b"] },
      nuke,
      ({ runs, error, output }) => {
        assert.deepEqual(profilesOf(runs), ["e2e-a", "e2e-b"]);
        assert.match(output, /Not using same-as-a, same account as e2e-a/);
        assert.match(output, /old: Invalid key/);
        assert.match(output, /no-region: no region is configured/);
        assert.equal(error, "2 AWS profiles are not done");
      }
    ));

  it("goes on with the next profile after a failure", (t) =>
    pipe(
      { t, profiles: ["e2e-a", "e2e-b"], results: { "e2e-a": { code: 1 } } },
      nuke,
      ({ runs, error, output }) => {
        assert.deepEqual(profilesOf(runs), ["e2e-a", "e2e-b"]);
        assert.match(output, /e2e-a: failed with the exit code 1\ne2e-b: done/);
        assert.equal(error, "1 AWS profiles are not done");
      }
    ));

  [{ code: 254 }, { code: null, signal: "SIGINT" }].forEach((result) =>
    it(`stops when a profile is canceled: ${JSON.stringify(result)}`, (t) =>
      pipe(
        { t, profiles: ["e2e-a", "e2e-b"], results: { "e2e-a": result } },
        nuke,
        ({ runs, error, output }) => {
          assert.deepEqual(profilesOf(runs), ["e2e-a"]);
          assert.match(output, /e2e-a: canceled\ne2e-b: not run/);
          assert.equal(error, "2 AWS profiles are not done");
        }
      ))
  );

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

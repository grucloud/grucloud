import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { before, describe, it } from "node:test";
import {
  callProp,
  find,
  forEach,
  get,
  includes,
  map,
  noop,
  pipe,
  tap,
} from "riocuru";
import { injectAnswers } from "@grucloud/prompts";
import { selectRegions } from "../GcAwsNukePromptRegion.js";
import { displayProfiles, selectProfile } from "../awsProfiles.js";
import { startFakeAws } from "./fakeAws.js";

const CREDENTIALS = `
[default]
aws_access_key_id = DEFAULT
aws_secret_access_key = secret
[with space]
aws_access_key_id = SPACE
aws_secret_access_key = secret
[old]
aws_access_key_id = OLD
aws_secret_access_key = secret
[broken]
aws_access_key_id = BROKEN
aws_secret_access_key = secret
`;

const CONFIG = `
[default]
region = us-east-1
[profile old]
region = eu-west-2
[profile sso]
sso_start_url = https://example.com/start
sso_region = us-east-1
sso_account_id = 111111111111
sso_role_name = dev
[profile mfa]
role_arn = arn:aws:iam::111111111111:role/dev
source_profile = default
mfa_serial = arn:aws:iam::111111111111:mfa/me
[profile empty]
region = us-east-1
`;

const ACCOUNTS = {
  DEFAULT: {
    account: "111111111111",
    user: "iam::111111111111:user/admin",
    alias: "my-company",
  },
  SPACE: {
    account: "222222222222",
    user: "sts::222222222222:assumed-role/dev/session",
    fullName: "Jane",
  },
  OLD: { code: "InvalidClientTokenId", message: "The token is invalid" },
  BROKEN: { code: "Unknown", message: "last line" },
};

const ALL = { config: CONFIG, credentials: CREDENTIALS };
const NONE = { config: "", credentials: "" };
const ONLY_DEFAULT = {
  config: "[default]\nregion = us-east-1\n",
  credentials: "",
};
const NONE_WORKING = {
  config:
    "[profile sso]\nsso_region = us-east-1\n[profile empty]\nregion = us-east-1\n",
  credentials: "",
};

// The profiles of this machine
const setProfiles = ({ config, credentials }) =>
  tap(() =>
    Promise.all([
      writeFile(process.env.AWS_CONFIG_FILE, config),
      writeFile(process.env.AWS_SHARED_CREDENTIALS_FILE, credentials),
    ])
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const assertMatch = (expected) => (actual) => assert.match(actual, expected);

// The table is the only text written on stdout
const captureTable = (t) => t.mock.method(console, "log", noop).mock;

const firstText = get("calls.0.arguments.0");

const answerNo = tap(() => {
  injectAnswers([false]);
});

const isInteractive = () => true;

const testRow = ([profile, ...cells]) =>
  it(
    `${profile}: ${cells.join(" ")}`,
    pipe(
      captureTable,
      setProfiles(ALL),
      tap(displayProfiles),
      firstText,
      callProp("split", "\n"),
      find(includes(`│ ${profile} `)),
      callProp("split", "│"),
      map(callProp("trim")),
      assertEqual(["", profile, ...cells, ""])
    )
  );

const ROWS = [
  ["default", "111111111111", "user/admin", "OK", "my-company"],
  ["with space", "222222222222", "role/dev", "OK", "Jane"],
  ["old", "", "", "Invalid key", ""],
  ["sso", "", "", "Session expired", ""],
  ["mfa", "", "", "MFA required", ""],
  ["empty", "", "", "No credentials", ""],
  ["broken", "", "", "last line", ""],
];

describe("awsProfiles", () => {
  before(() =>
    startFakeAws({
      accounts: ACCOUNTS,
      config: CONFIG,
      credentials: CREDENTIALS,
    })
  );

  pipe(ROWS, forEach(testRow));

  it(
    "no profiles",
    pipe(
      captureTable,
      setProfiles(NONE),
      tap(displayProfiles),
      firstText,
      assertMatch(/There are no AWS profiles/)
    )
  );

  it("the profile of the command line is not checked", () =>
    pipe({ profile: "old", isInteractive }, selectProfile, assertEqual("old")));

  it("the default profile without a terminal", () =>
    pipe(
      { isInteractive: () => false },
      selectProfile,
      assertEqual("default")
    ));

  it("the default profile when there is only one", () =>
    pipe(
      { isInteractive },
      setProfiles(ONLY_DEFAULT),
      selectProfile,
      assertEqual("default")
    ));

  it("asks for the profile when there are several", (t) =>
    pipe(
      { isInteractive },
      setProfiles(ALL),
      tap(() => {
        captureTable(t);
        injectAnswers(["with space"]);
      }),
      selectProfile,
      assertEqual("with space")
    ));

  it("fails when no profile works", (t) =>
    pipe(
      { isInteractive },
      setProfiles(NONE_WORKING),
      tap(() => {
        captureTable(t);
      }),
      (options) =>
        assert.rejects(() => selectProfile(options), /no AWS profile works/)
    ));

  it("the current region is the one of the profile", () =>
    pipe(
      { profile: "old" },
      setProfiles(ALL),
      answerNo,
      selectRegions,
      assertEqual({ profile: "old", regions: ["eu-west-2"] })
    ));

  it("keeps the regions of the command line", () =>
    pipe(
      { profile: "old", regions: ["us-east-1"] },
      selectRegions,
      assertEqual({ profile: "old", regions: ["us-east-1"] })
    ));
});

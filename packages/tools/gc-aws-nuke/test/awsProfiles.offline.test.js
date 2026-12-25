import assert from "node:assert/strict";
import { chmod, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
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

// An aws command which knows these profiles, the last argument being the profile
const AWS = `#!/bin/sh
if [ "$2" = list-profiles ]; then printf "$PROFILES"; exit; fi
eval "profile=\\\${$#}"
case "$*" in *"--output json") eval "profile=\\\${$(($# - 2))}";; esac
case "$1 $profile" in
  "configure old") echo eu-west-2;;
  "configure default") echo us-east-1;;
  "sts default") echo '{"Account":"111111111111","Arn":"arn:aws:iam::111111111111:user/admin"}';;
  "sts with space") echo '{"Account":"222222222222","Arn":"arn:aws:sts::222222222222:assumed-role/dev/session"}';;
  "iam default") echo '{"AccountAliases":["my-company"]}';;
  "iam with space") echo '{"AccountAliases":[]}';;
  "account with space") echo '{"ContactInformation":{"FullName":"Jane"}}';;
  "sts old") echo "An error occurred (InvalidClientTokenId) when calling" >&2; exit 254;;
  "sts sso") echo "The SSO session has expired or is invalid" >&2; exit 255;;
  "sts empty") echo "Unable to locate credentials" >&2; exit 253;;
  *) printf "\\nfirst line\\nlast line\\n" >&2; exit 1;;
esac
`;

const ALL = "default\\nwith space\\nold\\nsso\\nempty\\nbroken\\n";
const NONE_WORKING = "old\\nsso\\n";

const PREFIX = path.join(tmpdir(), "gc-aws-nuke-");

const writeAws = pipe(
  () => mkdtemp(PREFIX),
  tap((dir) => writeFile(path.join(dir, "aws"), AWS)),
  tap((dir) => chmod(path.join(dir, "aws"), 0o755))
);

const setProfiles = (profiles) =>
  tap(() => {
    process.env.PROFILES = profiles;
  });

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
  ["empty", "", "", "No credentials", ""],
  ["broken", "", "", "last line", ""],
];

describe("awsProfiles", () => {
  before(
    pipe(writeAws, (dir) => {
      process.env.PATH = `${dir}:/usr/bin:/bin`;
    })
  );

  pipe(ROWS, forEach(testRow));

  it(
    "no profiles",
    pipe(
      captureTable,
      setProfiles(""),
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
      setProfiles("default\\n"),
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

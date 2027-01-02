import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { assign, noop, pipe, tap } from "riocuru";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { CloudTrail } from "../CloudTrail/CloudTrail.js";
import { generateCode } from "../gencodeTester.js";

const config = { region: "us-east-1" };

const compare = compareAws({});
const cost = createCost();

const spec = pipe(
  { compare, cost },
  CloudTrail,
  assign({ group: () => "CloudTrail", groupType: () => "CloudTrail::Trail" }),
  createSpec({ config })
);

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

// The code of a trail with these properties
const generate = pipe(
  (properties) => ({
    spec,
    lives: [
      {
        Name: "trail",
        TrailARN: "arn:aws:cloudtrail:us-east-1:123456789012:trail/trail",
        HomeRegion: "us-east-1",
        ...properties,
      },
    ],
  }),
  generateCode,
  readCode
);

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

const assertMatch = (expected) => (code) => assert.match(code, expected);

const assertNoMatch = (expected) => (code) =>
  assert.doesNotMatch(code, expected);

describe("CloudTrail::Trail gencode", () => {
  it("does not write RecursiveLogging when it is the default", (t) =>
    pipe(
      { RecursiveLogging: true },
      silence(t),
      generate,
      tap(assertMatch(/Name: "trail"/)),
      assertNoMatch(/RecursiveLogging/)
    ));

  it("writes RecursiveLogging when it is disabled", (t) =>
    pipe(
      { RecursiveLogging: false },
      silence(t),
      generate,
      assertMatch(/RecursiveLogging: false/)
    ));
});

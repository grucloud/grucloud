import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, objOf, pipe } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { InternetMonitorMonitor } from "../InternetMonitorMonitor.js";

const spec = {
  compare: compareAws({})({}),
  ...InternetMonitorMonitor({ compare: compareAws({}) }),
};

const hasDiff = pipe(
  objOf("Resources"),
  (target) => ({ ...spec, target, live: { Resources: ["arn:a", "arn:b"] } }),
  spec.compare,
  get("hasDataDiff")
);

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("InternetMonitor Monitor", () => {
  it("ignores the order of the resources", () =>
    pipe(["arn:b", "arn:a"], hasDiff, assertEqual(false)));

  it("finds a resource to add", () =>
    pipe(["arn:b", "arn:a", "arn:c"], hasDiff, assertEqual(true)));
});

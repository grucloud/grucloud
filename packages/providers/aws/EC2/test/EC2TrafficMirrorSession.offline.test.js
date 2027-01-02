import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { get, noop, pipe, set, tap } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { generateCode } from "../../gencodeTester.js";
import { readOmitted } from "../../omittedTester.js";
import createEC2 from "../EC2Spec.js";
import { EC2TrafficMirrorSession } from "../EC2TrafficMirrorSession.js";
import { createCost } from "../../AwsCost.js";

const spec = {
  omitPropertiesExtra: [],
  omitPropertiesDiff: [],
  propertiesDefaultArray: [],
  compare: compareAws({})({}),
  ...EC2TrafficMirrorSession({ cost: createCost() }),
  ...readOmitted({ createSpecs: createEC2, type: "TrafficMirrorSession" }),
  findName: () => get("TrafficMirrorSessionId"),
  group: "EC2",
  groupType: "EC2::TrafficMirrorSession",
};

const live = {
  TrafficMirrorSessionId: "tms-1",
  OwnerId: "123456789012",
  PacketLength: 8500,
  SessionNumber: 8,
};

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

const generate = pipe(
  (live) => ({ spec, lives: [live] }),
  generateCode,
  readCode
);

const hasDiff = (target) =>
  spec.compare({ ...spec, target, live, lives: [], config: {} }).hasDataDiff;

describe("EC2TrafficMirrorSession", () => {
  it("gencode writes neither the account nor the default packet length", (t) =>
    pipe(live, silence(t), generate, (code) => {
      assert.match(code, /SessionNumber: 8/);
      assert.doesNotMatch(code, /OwnerId|PacketLength/);
    }));

  it("gencode writes the packet length chosen by the user", (t) =>
    pipe(live, set("PacketLength", 100), silence(t), generate, (code) => {
      assert.match(code, /PacketLength: 100/);
    }));

  it("only updates the session when it changes", () => {
    assert.equal(hasDiff({ SessionNumber: 8 }), false);
    assert.equal(hasDiff({ SessionNumber: 8, OwnerId: "210987654321" }), false);
    assert.equal(hasDiff({ SessionNumber: 9 }), true);
  });
});

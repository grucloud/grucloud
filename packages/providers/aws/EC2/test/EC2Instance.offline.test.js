import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { get, noop, pipe, tap } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { generateCode } from "../../gencodeTester.js";
import { EC2Instance } from "../EC2Instance.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const spec = {
  omitPropertiesExtra: [],
  propertiesDefaultArray: [],
  ...EC2Instance({ cost }),
  // The one of EC2Instance needs the other resources
  findName: () => get("InstanceId"),
  group: "EC2",
  groupType: "EC2::Instance",
};

const live = {
  InstanceId: "i-1",
  InstanceType: "t4g.micro",
  BootMode: "uefi-preferred",
  CurrentInstanceBootMode: "uefi",
  NetworkInterfaces: [],
};

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

describe("EC2Instance", () => {
  it("gencode does not write the boot modes, set by the image", (t) =>
    pipe(
      { spec, lives: [live] },
      tap(() => t.mock.method(console, "log", noop)),
      generateCode,
      readCode,
      (code) => {
        assert.match(code, /InstanceType: "t4g.micro"/);
        assert.doesNotMatch(code, /BootMode/);
      }
    ));
});

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { get, noop, pipe, tap } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { generateCode } from "../../gencodeTester.js";
import { AppConfigExtensionAssociation } from "../AppConfigExtensionAssociation.js";

const spec = {
  omitPropertiesExtra: [],
  omitPropertiesDiff: [],
  propertiesDefaultArray: [],
  ...AppConfigExtensionAssociation({}),
  group: "AppConfig",
  groupType: "AppConfig::ExtensionAssociation",
  // The names come from the dependencies, there are none here
  findName: () => get("ExtensionAssociationId"),
  inferName: () => () => "my-association",
};

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const generate = pipe(
  (properties) => ({
    spec,
    lives: [{ ExtensionAssociationId: "my-association", ...properties }],
  }),
  generateCode,
  readCode
);

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

const hasDiff = ({ target, live }) =>
  compareAws({})({})({ ...spec, target, live, lives: [], config: {} })
    .hasDataDiff;

describe("AppConfig ExtensionAssociation", () => {
  // Returned by the AWS Emulator, not by AWS
  it("gencode leaves out the empty parameters", (t) =>
    pipe({ Parameters: {} }, silence(t), generate, (code) => {
      assert.match(code, /type: "ExtensionAssociation"/);
      assert.doesNotMatch(code, /Parameters/);
    }));

  it("gencode writes the parameters", (t) =>
    pipe({ Parameters: { key: "value" } }, silence(t), generate, (code) => {
      assert.match(code, /key: "value"/);
    }));

  it("no update for the empty parameters", () => {
    assert.equal(hasDiff({ target: {}, live: { Parameters: {} } }), false);
  });

  it("updates when the parameters change", () => {
    assert.equal(
      hasDiff({ target: { Parameters: { key: "value" } }, live: {} }),
      true
    );
  });
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createCost } from "../../AwsCost.js";
import { S3ControlStorageLensConfiguration } from "../S3ControlStorageLensConfiguration.js";

const ignoreResource = S3ControlStorageLensConfiguration({
  cost: createCost(),
}).ignoreResource({});

describe("S3Control StorageLensConfiguration", () => {
  it("does not generate the default dashboard of the account", () =>
    assert.equal(
      ignoreResource({ live: { ConfigId: "default-account-dashboard" } }),
      true
    ));

  it("generates the other dashboards", () =>
    assert.equal(
      ignoreResource({ live: { ConfigId: "my-dashboard" } }),
      false
    ));
});

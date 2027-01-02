import path from "node:path";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { configProviderDefault } from "@grucloud/core/Common.js";
import { createCost } from "../../AwsCost.js";
import { EC2Volume } from "../EC2Volume.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const config = {
  ...configProviderDefault,
  providerName: "aws",
  projectName: "test",
  stage: "dev",
  region: "us-east-1",
};

const getZone = (properties) =>
  pipe(
    { name: "volume", properties, dependencies: {}, config },
    EC2Volume({ cost }).configDefault,
    get("AvailabilityZone")
  );

describe("EC2Volume", () => {
  it("is in the first zone of the region by default", () => {
    assert.equal(getZone({}), "us-east-1a");
  });

  it("keeps its own zone", () => {
    assert.equal(
      getZone({ AvailabilityZone: "us-east-1b", Size: 5 }),
      "us-east-1b"
    );
  });
});

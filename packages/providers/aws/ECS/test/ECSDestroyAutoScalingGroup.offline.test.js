import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { destroyAutoScalingGroupById } from "../ECSCommon.js";

const config = { providerName: "aws", region: "us-east-1" };

const livesOf = (live) => ({ getById: () => () => live });

describe("the Auto Scaling group of a cluster", () => {
  // The definition of the group is created without the one of its service
  it("has a definition to be destroyed with", () =>
    assert.doesNotThrow(() =>
      destroyAutoScalingGroupById({ lives: livesOf({ name: "group" }), config })
    ));

  it("may not exist", () =>
    assert.equal(
      destroyAutoScalingGroupById({ lives: livesOf(undefined), config })("arn"),
      undefined
    ));
});

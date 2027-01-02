import assert from "node:assert";
import { describe, it } from "node:test";
import { createCost } from "../../AwsCost.js";
import { AutoScalingPolicy } from "../AutoScalingPolicy.js";

const isManagedByOther = AutoScalingPolicy({
  cost: createCost(),
}).managedByOther({});

describe("AutoScalingPolicy", () => {
  it("the policy created by ECS is managed by other", () =>
    assert.equal(
      isManagedByOther({
        PolicyName:
          "ECSManagedAutoScalingPolicy-e5156753-678f-40be-9960-d026bff63f88",
      }),
      true
    ));

  it("the policy of the user is not", () =>
    assert.equal(
      isManagedByOther({ PolicyName: "Target Tracking Policy" }),
      false
    ));
});

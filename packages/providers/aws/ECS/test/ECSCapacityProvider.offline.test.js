import assert from "node:assert";
import { describe, it } from "node:test";
import { eq, find, get, pipe } from "riocuru";
import ECSSpec from "../ECSSpec.js";

const spec = pipe(ECSSpec(), find(eq(get("type"), "CapacityProvider")));

const generateCode = spec.filterLive({ lives: [], providerConfig: {} });

const assertDeepEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("ECSCapacityProvider", () => {
  it("the managed draining set by AWS is not in the generated code", () =>
    pipe(
      {
        name: "cp",
        autoScalingGroupProvider: {
          autoScalingGroupArn: "arn:asg",
          managedDraining: "ENABLED",
          managedTerminationProtection: "DISABLED",
        },
      },
      generateCode,
      assertDeepEqual({
        name: "cp",
        autoScalingGroupProvider: { managedTerminationProtection: "DISABLED" },
      })
    ));

  it("the managed draining disabled by the user is", () =>
    pipe(
      {
        name: "cp",
        autoScalingGroupProvider: { managedDraining: "DISABLED" },
      },
      generateCode,
      assertDeepEqual({
        name: "cp",
        autoScalingGroupProvider: { managedDraining: "DISABLED" },
      })
    ));
});

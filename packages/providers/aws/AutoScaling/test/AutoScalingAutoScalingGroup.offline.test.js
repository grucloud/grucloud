import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { has, pipe } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { AutoScalingAutoScalingGroup } from "../AutoScalingAutoScalingGroup.js";

const { getById, dependencies } = AutoScalingAutoScalingGroup({
  cost: createCost(),
});

const decorate = getById.decorate({});

const toSubnets = dependencies.subnets.dependencyIds({});

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("AutoScaling::AutoScalingGroup subnets", () => {
  it("are sorted", () =>
    pipe(
      { VPCZoneIdentifier: "subnet-2,subnet-1" },
      decorate,
      toSubnets,
      assertEqual(["subnet-1", "subnet-2"])
    ));

  it("may be missing", () =>
    pipe(
      { AvailabilityZones: ["us-east-1a"] },
      decorate,
      has("VPCZoneIdentifier"),
      assertEqual(false)
    ));

  it("are not dependencies when there are none", () => {
    pipe({}, toSubnets, assertEqual([]));
    pipe({ VPCZoneIdentifier: "" }, toSubnets, assertEqual([]));
  });
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, pipe } from "riocuru";
import { free } from "../../AwsCost.js";
import { DocDBDBSubnetGroup } from "../DocDBDBSubnetGroup.js";

const getSubnets = (live) =>
  pipe(
    DocDBDBSubnetGroup({ cost: { free } }),
    get("dependencies.subnets.dependencyIds"),
    applyTo({}),
    applyTo(live)
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("DocDB::DBSubnetGroup", () => {
  it("depends on its subnets", () =>
    pipe({ SubnetIds: ["subnet-1"] }, getSubnets, assertEqual(["subnet-1"])));

  // The group "default" of the AWS Emulator
  it("accepts a group without subnets", () =>
    pipe({ DBSubnetGroupName: "default" }, getSubnets, assertEqual(undefined)));
});

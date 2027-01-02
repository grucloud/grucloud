import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { AutoScalingLaunchConfiguration } from "../AutoScalingLaunchConfiguration.js";

const { configDefault } = AutoScalingLaunchConfiguration({
  cost: createCost(),
});

const toUserData = (properties) =>
  pipe(
    { properties, dependencies: {}, config: { region: "us-east-1" } },
    configDefault,
    get("UserData")
  );

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("AutoScaling::LaunchConfiguration", () => {
  it("encodes the user data", () =>
    pipe(
      { InstanceType: "t2.micro", UserData: "#!/bin/sh" },
      toUserData,
      assertEqual("IyEvYmluL3No")
    ));

  it("can be created without user data", () =>
    pipe({ InstanceType: "t2.micro" }, toUserData, assertEqual(undefined)));
});

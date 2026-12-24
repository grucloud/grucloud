import assert from "node:assert";
import { describe, it } from "node:test";
import { forEach, get, has, identity, pipe } from "riocuru";
import { configProviderDefault } from "@grucloud/core/Common.js";
import { EC2Subnet } from "../EC2Subnet.js";

const { configDefault, filterLive } = EC2Subnet({ compare: identity });

const vpcLive = { VpcId: "vpc-1", CidrBlock: "10.0.0.0/24" };

const config = {
  ...configProviderDefault,
  providerName: "aws",
  projectName: "test",
  stage: "dev",
};

// The live subnet => the properties in the generated code
const toProperties = filterLive({
  lives: [{ id: "vpc-1", live: vpcLive }],
  providerConfig: {},
});

// The properties => the input that creates the subnet
const toInput = (properties) =>
  configDefault({
    name: "vpc::subnet",
    properties,
    dependencies: { vpc: { live: vpcLive } },
    config,
  });

const assertEqual = (expected) => (actual) =>
  assert.strictEqual(actual, expected);

const subnets = [
  ["as large as its VPC", "10.0.0.0/24"],
  ["at the start of its VPC", "10.0.0.0/28"],
  ["at the end of its VPC", "10.0.0.240/28"],
];

describe("EC2Subnet", () => {
  pipe(
    subnets,
    forEach(([name, CidrBlock]) =>
      it(`a subnet ${name} is created with the same address range`, () =>
        pipe(
          { VpcId: "vpc-1", CidrBlock },
          toProperties,
          toInput,
          get("CidrBlock"),
          assertEqual(CidrBlock)
        ))
    )
  );

  it("a subnet without NewBits has no address range", () =>
    pipe({}, toInput, has("CidrBlock"), assertEqual(false)));
});

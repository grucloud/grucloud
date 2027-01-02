import path from "node:path";
import assert from "node:assert";
import { describe, it } from "node:test";
import {
  forEach,
  get,
  has,
  identity,
  map,
  pick,
  pipe,
  pluck,
  tap,
} from "riocuru";
import { configProviderDefault } from "@grucloud/core/Common.js";
import { createLives } from "@grucloud/core/Lives.js";
import { createCost } from "../../AwsCost.js";
import { EC2Subnet } from "../EC2Subnet.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const {
  configDefault,
  dependencies,
  filterLive,
  findName,
  getList,
  getResourceName,
} = EC2Subnet({ compare: identity, cost });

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

  it("a subnet in a secondary range keeps its address range", () =>
    pipe(
      { VpcId: "vpc-1", CidrBlock: "100.64.10.0/24" },
      toProperties,
      pick(["CidrBlock", "NewBits", "NetworkNumber"]),
      tap((properties) =>
        assert.deepStrictEqual(properties, { CidrBlock: "100.64.10.0/24" })
      ),
      toInput,
      get("CidrBlock"),
      assertEqual("100.64.10.0/24")
    ));
});

const toSubnet = ([SubnetId, VpcId, name, CidrBlock]) => ({
  SubnetId,
  VpcId,
  CidrBlock,
  Tags: [{ Key: "Name", Value: name }],
});

const assignDistinctNames = getList.transformListPost();

const lives = createLives();
lives.addResources({
  groupType: "EC2::Vpc",
  resources: [
    { id: "vpc-1", name: "one", providerName: "aws", live: vpcLive },
    { id: "vpc-2", name: "two", providerName: "aws", live: vpcLive },
  ],
});
lives.addResources({
  groupType: "EC2::VpcIpv4CidrBlockAssociation",
  resources: [
    {
      id: "range-1",
      name: "100.64.0.0/16",
      providerName: "aws",
      live: { VpcId: "vpc-1", CidrBlock: "100.64.0.0/16" },
    },
  ],
});

// As text, "9.0.0.0" is after "10.0.0.0" and "100.64.0.0"
const namedSubnets = pipe(
  [
    ["subnet-1", "vpc-1", "private", "100.64.0.0/24"],
    ["subnet-2", "vpc-1", "private", "9.0.0.0/24"],
    ["subnet-3", "vpc-1", "private", "10.0.0.0/24"],
    ["subnet-4", "vpc-1", "public", "10.0.1.0/24"],
    ["subnet-5", "vpc-2", "private", "10.0.0.0/24"],
  ],
  map(toSubnet)
);

describe("EC2Subnet names", () => {
  it("the subnets of a VPC with the same name get distinct names", () =>
    pipe(
      namedSubnets,
      assignDistinctNames,
      map(findName({ lives, config })),
      (names) =>
        assert.deepStrictEqual(names, [
          "one::private-100.64.0.0",
          "one::private",
          "one::private-10.0.0.0",
          "one::public",
          "two::private",
        ])
    ));

  it("gencode writes the distinct names", () =>
    pipe(namedSubnets, assignDistinctNames, map(getResourceName()), (names) =>
      assert.deepStrictEqual(names, [
        "private-100.64.0.0",
        "private",
        "private-10.0.0.0",
        "public",
        "private",
      ])
    ));

  it("the IPv6 only subnets get distinct names", () =>
    pipe(
      ["2600:1f18:26dd:fe01::/64", "2600:1f18:26dd:fe00::/64"],
      map((Ipv6CidrBlock) => ({
        VpcId: "vpc-1",
        Tags: [{ Key: "Name", Value: "v6" }],
        Ipv6CidrBlockAssociationSet: [{ Ipv6CidrBlock }],
      })),
      assignDistinctNames,
      map(findName({ lives, config })),
      (names) =>
        assert.deepStrictEqual(names, [
          "one::v6-2600:1f18:26dd:fe01",
          "one::v6",
        ])
    ));

  it("the subnets without a name are left as they are", () =>
    pipe(
      [{ SubnetId: "subnet-1", VpcId: "vpc-1", CidrBlock: "10.0.0.0/24" }],
      (unnamed) => [...unnamed, { ...unnamed[0], SubnetId: "subnet-2" }],
      assignDistinctNames,
      pluck("DistinctName"),
      (names) => assert.deepStrictEqual(names, [undefined, undefined])
    ));

  it("a subnet depends on the secondary range which has it", () =>
    pipe(
      namedSubnets,
      map(
        dependencies.vpcIpv4CidrBlockAssociation.dependencyId({ lives, config })
      ),
      (ids) =>
        assert.deepStrictEqual(ids, [
          "range-1",
          undefined,
          undefined,
          undefined,
          undefined,
        ])
    ));
});

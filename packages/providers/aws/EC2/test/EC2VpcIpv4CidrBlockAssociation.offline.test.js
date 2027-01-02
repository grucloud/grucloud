import assert from "node:assert";
import { describe, it } from "node:test";
import { identity, map, objOf, pipe } from "riocuru";
import { EC2VpcIpv4CidrBlockAssociation } from "../EC2VpcIpv4CidrBlockAssociation.js";
import { createCost } from "../../AwsCost.js";

const { create, getById } = EC2VpcIpv4CidrBlockAssociation({
  cost: createCost(),
  compare: identity,
});

const CidrBlock = "100.64.0.0/16";

const toAssociation = (State) => ({ CidrBlock, CidrBlockState: { State } });

const findInVpc = getById.decorate({
  lives: {},
  live: { VpcId: "vpc-1", CidrBlock },
});

const assertUndefined = (live) => assert.strictEqual(live, undefined);

describe("EC2VpcIpv4CidrBlockAssociation", () => {
  it("is up once associated: its subnets cannot be created before", () =>
    pipe(
      ["associating", "associated", "disassociated"],
      map(pipe(toAssociation, create.isInstanceUp)),
      (results) => assert.deepStrictEqual(results, [false, true, false])
    ));

  it("a range which was removed and added again is the new one", () =>
    pipe(
      ["disassociated", "associating"],
      map(toAssociation),
      objOf("CidrBlockAssociationSet"),
      findInVpc,
      (live) => assert.deepStrictEqual(live, toAssociation("associating"))
    ));

  it("a removed range is found: destroy waits for this state", () =>
    pipe(
      ["disassociated"],
      map(toAssociation),
      objOf("CidrBlockAssociationSet"),
      findInVpc,
      (live) => assert.deepStrictEqual(live, toAssociation("disassociated"))
    ));

  it("a range which the VPC does not have is not found", () =>
    pipe({ CidrBlockAssociationSet: [] }, findInVpc, assertUndefined));
});

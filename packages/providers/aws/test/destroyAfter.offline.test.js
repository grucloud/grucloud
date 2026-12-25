import assert from "node:assert";
import { describe, it } from "node:test";
import {
  all,
  callProp,
  eq,
  filter,
  filterOut,
  find,
  flatMap,
  get,
  isEmpty,
  isIn,
  map,
  pipe,
  pluck,
  switchCase,
  tap,
  uniq,
} from "riocuru";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { fnSpecs } from "../AwsProviderSpec.js";

const config = { region: "us-east-1" };
const specs = pipe(config, fnSpecs, map(createSpec({ config })));

const findSpec = (groupType) =>
  pipe(specs, find(eq(get("groupType"), groupType)));

// All the types that the given types depend on, directly or not
const collectDependencies = ({ pending, seen = [] }) =>
  pipe(
    pending,
    filterOut(isIn(seen)),
    uniq,
    switchCase(
      isEmpty,
      () => seen,
      pipe(
        all({
          pending: flatMap(pipe(findSpec, get("dependsOnTypeDestroy", []))),
          seen: (types) => [...seen, ...types],
        }),
        collectDependencies
      )
    )
  );

const specsDestroyAfter = pipe(
  specs,
  filterOut(pipe(get("destroyAfter"), isEmpty))
);

describe("destroyAfter", () => {
  it("the network has types to destroy before it", () =>
    pipe(
      specsDestroyAfter,
      pluck("groupType"),
      callProp("toSorted"),
      tap((types) => {
        assert.deepEqual(types, [
          "EC2::InternetGatewayAttachment",
          "EC2::NatGateway",
          "EC2::Route",
          "EC2::RouteTableAssociation",
          "EC2::SecurityGroupRuleEgress",
          "EC2::SecurityGroupRuleIngress",
          "EC2::VpcEndpoint",
        ]);
      })
    ));

  it("the network is destroyed after the ECS services and the EKS nodes", () =>
    pipe(
      specsDestroyAfter,
      flatMap(get("destroyAfter")),
      uniq,
      tap((types) => {
        assert.deepEqual(types, ["ECS::Service", "EKS::NodeGroup"]);
      })
    ));

  it("refers to existing types", () =>
    pipe(
      specsDestroyAfter,
      flatMap(get("destroyAfter")),
      filterOut(findSpec),
      tap((unknown) => {
        assert.deepEqual(unknown, []);
      })
    ));

  // Otherwise each one would wait for the other
  it("a type does not depend on what is destroyed before it", () =>
    pipe(
      specsDestroyAfter,
      filter(({ groupType, destroyAfter }) =>
        pipe(
          { pending: [groupType] },
          collectDependencies,
          find(isIn(destroyAfter))
        )
      ),
      pluck("groupType"),
      tap((cycles) => {
        assert.deepEqual(cycles, []);
      })
    ));
});

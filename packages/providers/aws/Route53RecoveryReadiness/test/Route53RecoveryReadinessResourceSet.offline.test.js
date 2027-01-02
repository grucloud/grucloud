import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyTo,
  callProp,
  filterOut,
  forEach,
  get,
  isEmpty,
  map,
  pipe,
} from "riocuru";
import { createCost } from "../../AwsCost.js";
import { Route53RecoveryReadinessResourceSet } from "../Route53RecoveryReadinessResourceSet.js";

const spec = Route53RecoveryReadinessResourceSet({ cost: createCost() });

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const createLive = (ResourceSetType) => ({
  ResourceSetName: "my-set",
  ResourceSetType,
  Resources: [
    { ReadinessScopes: ["arn:cell1"], ResourceArn: "arn:one" },
    { ReadinessScopes: ["arn:cell2"], ResourceArn: "arn:two" },
  ],
});

// { cells: [the ids], dynamoDBTable: [the ids] }, without the empty ones
const idsOf = (live) =>
  pipe(
    spec,
    get("dependencies"),
    map(pipe(callProp("dependencyIds", {}), applyTo(live))),
    filterOut(isEmpty)
  );

const testKind = ([resourceSetType, key]) =>
  it(`${resourceSetType}: ${key}`, () =>
    pipe(
      resourceSetType,
      createLive,
      idsOf,
      assertEqual({
        cells: ["arn:cell1", "arn:cell2"],
        [key]: ["arn:one", "arn:two"],
      })
    ));

// Without the dependency, the set can be created before its cells or its resources
describe("Route53RecoveryReadiness ResourceSet dependencies", () => {
  // The types of AWS are not always written as the ones of gc
  pipe(
    [
      ["AWS::DynamoDB::Table", "dynamoDBTable"],
      ["AWS::AutoScaling::AutoScalingGroup", "autoScalingGroup"],
      ["AWS::ApiGateway::Stage", "apiGatewayStage"],
      ["AWS::ApiGatewayV2::Stage", "apiGatewayV2Stage"],
      ["AWS::CloudWatch::Alarm", "cloudWatchAlarm"],
      ["AWS::EC2::VPC", "vpc"],
      ["AWS::EC2::VPNGateway", "vpnGateway"],
    ],
    forEach(testKind)
  );

  it("only depends on the cells for another type", () =>
    pipe(
      "AWS::MSK::Cluster",
      createLive,
      idsOf,
      assertEqual({ cells: ["arn:cell1", "arn:cell2"] })
    ));

  it("has no other way to find them", () =>
    assert.equal(spec.findDependencies, undefined));
});

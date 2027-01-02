import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, identity, pipe } from "riocuru";
import { configProviderDefault } from "@grucloud/core/Common.js";
import { createCost } from "../../AwsCost.js";
import { RDSDBCluster } from "../RDSDBCluster.js";

const { compare, configDefault } = RDSDBCluster({
  compare: identity,
  cost: createCost(),
});

const config = {
  ...configProviderDefault,
  providerName: "aws",
  projectName: "test",
  stage: "dev",
};

const toPayload = (properties) =>
  configDefault({
    name: "my-cluster",
    namespace: "",
    properties,
    dependencies: {},
    config,
  });

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("RDS::DBCluster", () => {
  it("enables the Data API when creating the cluster", () =>
    pipe(
      { HttpEndpointEnabled: true },
      toPayload,
      get("EnableHttpEndpoint"),
      assertEqual(true)
    ));

  it("does not enable the Data API by default", () =>
    pipe(
      { HttpEndpointEnabled: false },
      toPayload,
      get("EnableHttpEndpoint"),
      assertEqual(undefined)
    ));

  it("does not compare the parameter which AWS does not return", () =>
    pipe(
      { Engine: "aurora-mysql", EnableHttpEndpoint: true },
      compare.filterAll(),
      assertEqual({ Engine: "aurora-mysql" })
    ));
});

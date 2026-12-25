import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { all, assign, get, identity, pipe } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { EC2TransitGatewayRouteTableAssociation } from "../EC2TransitGatewayRouteTableAssociation.js";
import { EC2TransitGatewayRouteTablePropagation } from "../EC2TransitGatewayRouteTablePropagation.js";

const payload = {
  TransitGatewayAttachmentId: "tgw-attach-1",
  TransitGatewayRouteTableId: "tgw-rtb-1",
};

const createEndpoint =
  ({ method, code }) =>
  () => ({
    [method]: pipe(
      () => Object.assign(new Error(code), { name: code }),
      (error) => Promise.reject(error)
    ),
  });

const toClient = ({ spec: { type } }) =>
  AwsClient({
    spec: { type, groupType: `EC2::${type}` },
    config: { region: "us-east-1" },
  });

const input = {
  name: "name",
  payload,
  lives: {},
  programOptions: {},
  resolvedDependencies: {},
  dependencies: () => ({}),
};

// AWS answers with the error { name: code }
const createWith = pipe(
  assign({ method: get("spec.create.method") }),
  all({ client: toClient, endpoint: createEndpoint, spec: get("spec") }),
  ({ client, endpoint, spec }) => client(endpoint).create(spec.create)(input)
);

const association = EC2TransitGatewayRouteTableAssociation({
  compare: identity,
});

const propagation = EC2TransitGatewayRouteTablePropagation({
  compare: identity,
});

const assertCreated = (actual) => assert.deepEqual(actual, payload);

describe("EC2 transit gateway route table", () => {
  it("an attachment which AWS already associated is created", () =>
    pipe(
      {
        spec: association,
        code: "Resource.AlreadyAssociated",
      },
      createWith,
      assertCreated
    ));

  it("a propagation which AWS already enabled is created", () =>
    pipe(
      {
        spec: propagation,
        code: "TransitGatewayRouteTablePropagation.Duplicate",
      },
      createWith,
      assertCreated
    ));

  it("the other errors are not ignored", () =>
    assert.rejects(
      () =>
        createWith({
          spec: association,
          code: "IncorrectState",
        }),
      { name: "IncorrectState" }
    ));
});

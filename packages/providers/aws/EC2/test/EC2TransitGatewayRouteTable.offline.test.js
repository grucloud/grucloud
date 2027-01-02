import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { all, assign, get, identity, map, pipe, reject } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { createCost } from "../../AwsCost.js";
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
      reject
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
  cost: createCost(),
});

const propagation = EC2TransitGatewayRouteTablePropagation({
  compare: identity,
  cost: createCost(),
});

const assertCreated = (actual) => assert.deepEqual(actual, payload);

// Only the first attachment is known: the other one is still being created.
const KNOWN = {
  "TransitGatewayVpcAttachment::tgw-attach-1": { name: "attachment-1" },
  "TransitGatewayRouteTable::tgw-rtb-1": { name: "table" },
};

const lives = {
  getById:
    ({ type }) =>
    (id) =>
      KNOWN[`${type}::${id}`],
};

const findNames = ({ findName }) =>
  pipe(
    ["tgw-attach-2", "tgw-attach-1"],
    map(
      pipe(
        (TransitGatewayAttachmentId) => ({
          TransitGatewayAttachmentId,
          TransitGatewayRouteTableId: "tgw-rtb-1",
        }),
        findName({ lives, config: { providerName: "aws" } })
      )
    )
  );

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

  // AWS links each new attachment to the default route table by itself.
  it("names the association of an attachment which is not known yet by its id", () =>
    assert.deepEqual(findNames(association), [
      "tgw-rtb-assoc::tgw-attach-2::table",
      "tgw-rtb-assoc::attachment-1::table",
    ]));

  it("names the propagation of an attachment which is not known yet by its id", () =>
    assert.deepEqual(findNames(propagation), [
      "tgw-rtb-propagation::tgw-attach-2::table",
      "tgw-rtb-propagation::attachment-1::table",
    ]));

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

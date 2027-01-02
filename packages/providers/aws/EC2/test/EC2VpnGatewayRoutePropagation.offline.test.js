import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, pipe, tryCatch, reject } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { createCost } from "../../AwsCost.js";
import { EC2VpnGatewayRoutePropagation } from "../EC2VpnGatewayRoutePropagation.js";

const compare = () => () => ({});

const spec = {
  ...EC2VpnGatewayRoutePropagation({ compare, cost: createCost() }),
  groupType: "EC2::VpnGatewayRoutePropagation",
};

const LIVE = { GatewayId: "vgw-1", RouteTableId: "rtb-1" };

const rejectWith = pipe(
  ({ name }) => Object.assign(new Error(name), { name }),
  reject
);

const destroyWith = (error) =>
  pipe(
    {
      endpoint: () => ({
        disableVgwRoutePropagation: () => rejectWith(error),
      }),
    },
    get("endpoint"),
    AwsClient({ spec, config: { region: "us-east-1" } }),
    ({ destroy }) => destroy(spec.destroy),
    applyTo({ live: LIVE, id: "1", name: "my-propagation", lives: {} })
  );

const destroy = tryCatch(
  pipe(destroyWith, () => "destroyed"),
  get("message")
);

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("EC2::VpnGatewayRoutePropagation", () => {
  it("is destroyed when the gateway is already detached", () =>
    pipe({ name: "Gateway.NotAttached" }, destroy, assertEqual("destroyed")));

  it("reports another error", () =>
    pipe(
      { name: "UnauthorizedOperation" },
      destroy,
      assertEqual("UnauthorizedOperation")
    ));
});

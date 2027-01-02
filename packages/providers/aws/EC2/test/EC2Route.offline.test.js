import path from "node:path";
import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { assign, get, identity, pipe, pluck, tap } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { EC2Route } from "../EC2Route.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const { create } = EC2Route({ compare: identity, cost });

const VpcEndpointId = "vpce-1";
const RouteTableId = "rtb-1";

const route = { RouteTableId, GatewayId: VpcEndpointId };

const routeTable = { Routes: [route] };

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const createParams = ({ RouteTableIds }) => ({
  name: "my-route",
  payload: { VpcEndpointId, RouteTableId },
  dependencies: () => ({
    routeTable: { getLive: () => Promise.resolve(routeTable) },
  }),
  resolvedDependencies: {
    vpcEndpoint: {
      live: { VpcEndpointType: "Gateway", VpcEndpointId, RouteTableIds },
    },
  },
  lives: [],
});

const createRoute = ({ modifyVpcEndpoint, ...endpoint }) =>
  pipe(
    endpoint,
    createParams,
    create({
      client: { create: () => identity },
      endpoint: () => ({ modifyVpcEndpoint }),
      getById: () => () => Promise.resolve(route),
    })
  );

const resolveEmpty = () => Promise.resolve({});

// The requests which add a route table to the endpoint
const listRequests = pipe(
  assign({ modifyVpcEndpoint: () => mock.fn(resolveEmpty) }),
  tap(createRoute),
  get("modifyVpcEndpoint.mock.calls"),
  pluck("arguments[0]")
);

const request = { VpcEndpointId, AddRouteTableIds: [RouteTableId] };

describe("EC2 Route to a gateway endpoint", () => {
  // The endpoint is created with its route tables, adding one again may be refused
  it("does not add the route table that the endpoint already has", () =>
    pipe(
      { RouteTableIds: ["rtb-0", RouteTableId] },
      listRequests,
      assertEqual([])
    ));

  it("adds the route table when the endpoint has other ones", () =>
    pipe({ RouteTableIds: ["rtb-0"] }, listRequests, assertEqual([request])));

  it("adds the route table when the endpoint has none", () =>
    pipe({}, listRequests, assertEqual([request])));
});

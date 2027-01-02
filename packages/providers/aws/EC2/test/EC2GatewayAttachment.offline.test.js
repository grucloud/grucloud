import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { setTimeout } from "node:timers/promises";
import {
  all,
  callProp,
  get,
  identity,
  isIn,
  map,
  pipe,
  switchCase,
  tap,
  intersection,
} from "riocuru";
import { Planner } from "@grucloud/core/Planner.js";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { fnSpecs } from "../../AwsProviderSpec.js";

const config = { region: "us-east-1" };

const specs = pipe(
  config,
  fnSpecs,
  map(createSpec({ config, defaultOptions: { providerName: "aws" } }))
);

const createPlan = (type) => ({
  action: "CREATE",
  resource: {
    uri: `aws::EC2::${type}::my-${type}`,
    name: `my-${type}`,
    group: "EC2",
    type,
    groupType: `EC2::${type}`,
    providerName: "aws",
    dependencies: [],
  },
});

// The attachment takes longer than the other resources
const executor = pipe(
  get("item.resource.type"),
  switchCase(
    isIn(["InternetGatewayAttachment", "VpnGatewayAttachment"]),
    20,
    1
  ),
  setTimeout,
  () => ({ input: {}, output: {} })
);

const runPlanner = ({ types, events }) =>
  pipe(
    types,
    map(createPlan),
    all({
      plans: identity,
      dependsOnType: () => specs,
      dependsOnInstance: map(({ resource: { uri } }) => ({
        uri,
        dependsOn: [],
      })),
      executor: () => executor,
      onStateChange:
        () =>
        ({ resource, nextState }) => {
          events.push(`${resource.type} ${nextState}`);
        },
    }),
    Planner,
    callProp("run")
  );

// When each resource begins and ends
const listEvents = (types) =>
  pipe({ types, events: [] }, tap(runPlanner), get("events"));

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const assertStartsAfter = ({ type, attachment }) =>
  pipe(
    [type, attachment],
    listEvents,
    intersection([`${type} RUNNING`, `${attachment} DONE`]),
    assertEqual([`${attachment} DONE`, `${type} RUNNING`])
  );

// AWS refuses a gateway which is not attached to the VPC of the route table
describe("EC2 gateway attachment", () => {
  it("an internet gateway is attached before creating a route", () =>
    assertStartsAfter({
      type: "Route",
      attachment: "InternetGatewayAttachment",
    }));

  it("a VPN gateway is attached before creating a route", () =>
    assertStartsAfter({ type: "Route", attachment: "VpnGatewayAttachment" }));

  it("a VPN gateway is attached before enabling the propagation of the routes", () =>
    assertStartsAfter({
      type: "VpnGatewayRoutePropagation",
      attachment: "VpnGatewayAttachment",
    }));

  it("a route does not wait when there is no attachment to create", () =>
    pipe(["Route"], listEvents, assertEqual(["Route RUNNING", "Route DONE"])));
});

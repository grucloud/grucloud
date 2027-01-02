import assert from "node:assert";
import {
  all,
  defaultsDeep,
  eq,
  find,
  first,
  flatMap,
  get,
  isEmpty,
  map,
  pick,
  pipe,
  tap,
  unless,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pick(["RouteTableId", "GatewayId"]);

const findId = () =>
  pipe(
    ({ RouteTableId, GatewayId }) => `vpn-gw-rt::${GatewayId}::${RouteTableId}`
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2VpnGatewayRoutePropagation = ({ compare, cost }) => ({
  type: "VpnGatewayRoutePropagation",
  cost: cost.free,
  package: "ec2",
  client: "EC2",
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        () => live,
        all({
          routeTable: pipe(
            get("RouteTableId"),
            lives.getById({
              type: "RouteTable",
              group: "EC2",
              providerName: config.providerName,
            }),
            get("name", live.RouteTableId)
          ),
          vpnGateway: pipe(
            tap((params) => {
              assert(live.GatewayId);
            }),
            get("GatewayId"),
            lives.getById({
              type: "VpnGateway",
              group: "EC2",
              providerName: config.providerName,
            }),
            get("name")
          ),
        }),
        tap(({ routeTable, vpnGateway }) => {
          assert(routeTable);
          assert(vpnGateway);
        }),
        ({ routeTable, vpnGateway }) =>
          `vpn-gw-rt::${vpnGateway}::${routeTable}`
      )(),
  findId,
  pickId,
  omitProperties: ["GatewayId", "RouteTableId", "State"],
  compare: compare({ filterAll: () => pick([]) }),
  inferName:
    ({ dependenciesSpec: { routeTable, vpnGateway } }) =>
    () =>
      `vpn-gw-rt::${vpnGateway}::${routeTable}`,
  dependencies: {
    routeTable: {
      type: "RouteTable",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) => get("RouteTableId"),
    },
    vpnGateway: {
      type: "VpnGateway",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) => get("GatewayId"),
    },
    vpnGatewayAttachment: {
      type: "VpnGatewayAttachment",
      group: "EC2",
      dependsOnTypeOnly: true,
    },
  },
  create: {
    method: "enableVgwRoutePropagation",
    shouldRetryOnExceptionCodes: ["Gateway.NotAttached"],
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#disableVgwRoutePropagation-property
  destroy: {
    method: "disableVgwRoutePropagation",
    pickId,
    ignoreErrorCodes: [
      "InvalidVpnGatewayID.NotFound",
      "InvalidRouteTableID.NotFound",
      // Nothing is propagated any more
      "Gateway.NotAttached",
    ],
  },
  getList:
    ({ endpoint }) =>
    ({ lives, config }) =>
      pipe(
        lives.getByType({
          providerName: config.providerName,
          type: "RouteTable",
          group: "EC2",
        }),
        flatMap(
          pipe(get("live"), ({ RouteTableId, PropagatingVgws = [] }) =>
            pipe(() => PropagatingVgws, map(defaultsDeep({ RouteTableId })))()
          )
        )
      )(),
  getByName:
    ({ getById, endpoint }) =>
    ({ resolvedDependencies: { routeTable, vpnGateway } }) =>
      pipe(
        tap((params) => {
          assert(endpoint);
          assert(routeTable);
          assert(routeTable.live.RouteTableId);
          assert(vpnGateway.live.VpnGatewayId);
          assert(vpnGateway);
        }),
        () => ({
          RouteTableIds: [routeTable.live.RouteTableId],
        }),
        endpoint().describeRouteTables,
        get("RouteTables"),
        first,
        get("PropagatingVgws"),
        find(eq(get("GatewayId"), vpnGateway.live.VpnGatewayId)),
        unless(
          isEmpty,
          pipe(defaultsDeep({ GatewayId: vpnGateway.live.VpnGatewayId }))
        )
      )(),
  configDefault: ({
    properties,
    dependencies: { routeTable, vpnGateway },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(routeTable);
        assert(vpnGateway);
      }),
      all({
        RouteTableId: () => getField(routeTable, "RouteTableId"),
        GatewayId: () => getField(vpnGateway, "VpnGatewayId"),
      })
    )(),
});

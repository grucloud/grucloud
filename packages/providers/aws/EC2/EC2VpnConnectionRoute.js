import assert from "node:assert";
import {
  all,
  defaultsDeep,
  eq,
  filterOut,
  find,
  first,
  flatMap,
  get,
  map,
  pick,
  pipe,
  tap,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pick(["VpnConnectionId", "DestinationCidrBlock"]);
const ignoreErrorCodes = ["InvalidVpnConnectionID.NotFound"];

const findId = () =>
  pipe(
    ({ VpnConnectionId, DestinationCidrBlock }) =>
      `vpn-conn-route::${VpnConnectionId}::${DestinationCidrBlock}`
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2VpnConnectionRoute = ({ compare, cost }) => ({
  type: "VpnConnectionRoute",
  cost: cost.free,
  package: "ec2",
  client: "EC2",
  ignoreErrorCodes,
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        () => live,
        get("VpnConnectionId"),
        lives.getById({
          type: "VpnConnection",
          group: "EC2",
          providerName: config.providerName,
        }),
        get("name", live.VpnConnectionId),
        tap((vpnConnection) => {
          assert(vpnConnection);
        }),
        (vpnConnection) =>
          `vpn-conn-route::${vpnConnection}::${live.DestinationCidrBlock}`
      )(),
  findId,
  pickId,
  inferName:
    ({ dependenciesSpec: { vpnConnection } }) =>
    ({ DestinationCidrBlock }) =>
      `vpn-conn-route::${vpnConnection}::${DestinationCidrBlock}`,
  omitProperties: ["VpnConnectionId"],
  dependencies: {
    vpnConnection: {
      type: "VpnConnection",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) => get("VpnConnectionId"),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeVpnConnections-property
  getById: {
    method: "describeVpnConnections",
    getField: "VpnConnections",
    pickId: pipe(({ VpnConnectionId }) => ({
      VpnConnectionIds: [VpnConnectionId],
    })),
    decorate: ({ live, endpoint, config }) =>
      pipe(
        tap(({ Routes }) => {
          assert(live.VpnConnectionId);
          assert(Routes);
        }),
        get("Routes"),
        find(eq(get("DestinationCidrBlock"), live.DestinationCidrBlock)),
        defaultsDeep(live)
      ),
  },
  getList:
    ({ endpoint }) =>
    ({ lives, config }) =>
      pipe(
        lives.getByType({
          providerName: config.providerName,
          type: "VpnConnection",
          group: "EC2",
        }),
        flatMap(
          pipe(get("live"), ({ VpnConnectionId, Routes = [] }) =>
            pipe(() => Routes, map(defaultsDeep({ VpnConnectionId })))()
          )
        ),
        filterOut(eq(get("State"), "deleted"))
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createVpnConnectionRoute-property
  create: {
    method: "createVpnConnectionRoute",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: pipe(eq(get("State"), "available")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteVpnConnectionRoute-property
  destroy: {
    method: "deleteVpnConnectionRoute",
    pickId,
    isInstanceDown: pipe(eq(get("State"), "deleted")),
  },

  getByName:
    ({ getById, endpoint }) =>
    ({ properties, resolvedDependencies: { vpnConnection } }) =>
      pipe(
        tap((params) => {
          assert(endpoint);
          assert(vpnConnection);
          assert(properties({}).DestinationCidrBlock);
        }),
        () => ({
          VpnConnectionIds: [vpnConnection.live.VpnConnectionId],
        }),
        endpoint().describeVpnConnections,
        get("VpnConnections"),
        first,
        get("Routes"),
        find(
          eq(get("DestinationCidrBlock"), properties({}).DestinationCidrBlock)
        )
      )(),
  configDefault: ({
    properties: { DestinationCidrBlock },
    dependencies: { vpnConnection },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(DestinationCidrBlock);
        assert(vpnConnection);
      }),
      all({
        DestinationCidrBlock,
        VpnConnectionId: () => getField(vpnConnection, "VpnConnectionId"),
      })
    )(),
});

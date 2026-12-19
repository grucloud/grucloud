import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, eq, pick, fork } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "ClientVpnEndpoint",
});

const findId = () => pipe([get("AssociationId")]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2ClientVpnTargetNetwork = ({ compare }) => ({
  type: "ClientVpnTargetNetwork",
  package: "ec2",
  client: "EC2",
  ignoreErrorCodes: ["InvalidClientVpnEndpointId.NotFound"],
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe([
        fork({
          clientVpnEndpoint: pipe([
            tap(() => {
              assert(live.ClientVpnEndpointId);
            }),
            () => live,
            get("ClientVpnEndpointId"),
            lives.getById({
              type: "ClientVpnEndpoint",
              group: "EC2",
              providerName: config.providerName,
            }),
            get("name", live.ClientVpnEndpointId),
          ]),
          subnet: pipe([
            tap(() => {
              assert(live.SubnetId);
            }),
            () => live,
            get("SubnetId"),
            lives.getById({
              type: "Subnet",
              group: "EC2",
              providerName: config.providerName,
            }),
            get("name", live.SubnetId),
          ]),
        }),
        tap(({ clientVpnEndpoint, subnet }) => {
          assert(clientVpnEndpoint);
          assert(subnet);
        }),
        ({ clientVpnEndpoint, subnet }) =>
          `client-vpn-target-assoc::${clientVpnEndpoint}::${subnet}`,
      ])(),
  findId,
  omitProperties: [
    "ClientVpnEndpointId",
    "AssociationId",
    "SubnetId",
    "VpcId",
    "Status",
    "SecurityGroups",
  ],
  inferName: ({ dependenciesSpec: { clientVpnEndpoint, subnet } }) =>
    pipe([
      tap((params) => {
        assert(clientVpnEndpoint);
        assert(subnet);
      }),
      () => `client-vpn-target-assoc::${clientVpnEndpoint}::${subnet}`,
    ]),
  propertiesDefault: {},
  compare: compare({ filterAll: () => pick([]) }),
  dependencies: {
    clientVpnEndpoint: {
      type: "ClientVpnEndpoint",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) => get("ClientVpnEndpointId"),
    },
    subnet: {
      type: "Subnet",
      group: "EC2",
      parent: true,
      parentForName: true,
      dependencyId: ({ lives, config }) => get("SubnetId"),
    },
  },
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "ClientVpnEndpoint", group: "EC2" },
          pickKey: pipe([pick(["ClientVpnEndpointId"])]),
          method: "describeClientVpnTargetNetworks",
          getParam: "ClientVpnTargetNetworks",
          config,
          decorate: () =>
            pipe([
              ({ TargetNetworkId, ...other }) => ({
                SubnetId: TargetNetworkId,
                ...other,
              }),
            ]),
        }),
    ])(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeClientVpnTargetNetworks-property
  getById: {
    method: "describeClientVpnTargetNetworks",
    getField: "ClientVpnTargetNetworks",
    pickId: pipe([
      ({ AssociationId, ClientVpnEndpointId }) => ({
        AssociationIds: [AssociationId],
        ClientVpnEndpointId,
      }),
    ]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#associateClientVpnTargetNetwork-property
  create: {
    method: "associateClientVpnTargetNetwork",
    pickCreated: ({ payload }) =>
      pipe([
        ({ AssociationId }) => ({
          AssociationId,
          ClientVpnEndpointId: payload.ClientVpnEndpointId,
        }),
      ]),
    isInstanceUp: pipe([
      tap(({ Status }) => {
        logger.debug(`associateClientVpnTargetNetwork state: ${Status.Code}`);
      }),
      eq(get("Status.Code"), "associated"),
    ]),
    // configIsUp: { retryCount: 20 * 10, retryDelay: 5e3 },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#disassociateClientVpnTargetNetwork-property
  destroy: {
    method: "disassociateClientVpnTargetNetwork",
    pickId: pipe([pick(["ClientVpnEndpointId", "AssociationId"])]),
    isInstanceDown: pipe([
      tap(({ Status }) => {
        logger.debug(
          `disassociateClientVpnTargetNetwork state: ${Status.Code}`
        );
      }),
      eq(get("Status.Code"), "disassociated"),
    ]),
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { clientVpnEndpoint, subnet },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(clientVpnEndpoint);
        assert(subnet);
      }),
      () => otherProps,
      defaultsDeep({
        ClientVpnEndpointId: getField(clientVpnEndpoint, "ClientVpnEndpointId"),
        SubnetId: getField(subnet, "SubnetId"),
      }),
    ])(),
});

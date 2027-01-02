import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  eq,
  get,
  identity,
  not,
  omit,
  pick,
  pipe,
  switchCase,
  tap,
  when,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { pickModifiable } from "../updateFields.js";
import { Tagger } from "./DirectConnectCommon.js";
import { virtualInterfaceItems } from "./DirectConnectCost.js";

const isInstanceDown = pipe(eq(get("virtualInterfaceState"), "deleted"));

const buildArn = () =>
  pipe(
    get("arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ virtualInterfaceId }) => {
    assert(virtualInterfaceId);
  }),
  pick(["virtualInterfaceId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    ({ siteLinkEnabled, ...other }) => ({
      ...other,
      enableSiteLink: siteLinkEnabled,
    }),
    assign({
      arn: pipe(
        ({ virtualInterfaceId }) =>
          `arn:${config.partition}:directconnect:${
            config.region
          }:${config.accountId()}:dxvif/${virtualInterfaceId}`
      ),
    }),
    omitIfEmpty(["routeFilterPrefixes"])
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html
export const DirectConnectVirtualInterface = ({ compare, cost }) => ({
  type: "VirtualInterface",
  cost: cost.costOf(virtualInterfaceItems),
  package: "direct-connect",
  client: "DirectConnect",
  propertiesDefault: {},
  omitProperties: [
    "connectionId",
    "virtualInterfaceState",
    "virtualInterfaceId",
    "virtualGatewayId",
    "directConnectGatewayId",
    "bgpPeers",
    "ownerAccount",
    "arn",
    "awsLogicalDeviceId",
    "awsDeviceV2",
    "region",
    "customerRouterConfig",
    "jumboFrameCapable",
    "amazonSideAsn",
    "location",
    "connectionArn",
    "virtualInterfaceArn",
  ],
  inferName: () =>
    pipe(
      get("virtualInterfaceName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("virtualInterfaceName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("virtualInterfaceId"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    connection: {
      type: "Connection",
      group: "DirectConnect",
      dependencyId: () => pipe(get("connectionId")),
    },
    lag: {
      type: "Lag",
      group: "DirectConnect",
      dependencyId: () => pipe(get("connectionId")),
    },
    gateway: {
      type: "Gateway",
      group: "DirectConnect",
      dependencyId: () => pipe(get("directConnectGatewayId")),
    },
  },
  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "DirectConnectClientException",
  ],
  environmentVariables: [
    {
      path: "authKey",
      suffix: "AUTH_KEY",
    },
  ],
  compare: compare({ filterAll: () => pipe(omit(["authKey"])) }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#describeVirtualInterfaces-property
  getById: {
    method: "describeVirtualInterfaces",
    getField: "virtualInterfaces",
    pickId,
    decorate,
  },
  getList: {
    filterResource: not(isInstanceDown),
    method: "describeVirtualInterfaces",
    getParam: "virtualInterfaces",
    decorate,
  },
  create: {
    filterPayload: ({ connectionId, virtualInterfaceType, ...other }) =>
      pipe(
        () => virtualInterfaceType,
        switchCase(
          eq("public"),
          () => ({ newPublicVirtualInterface: other }),
          eq("private"),
          () => ({ newPrivateVirtualInterface: other }),
          eq("transit"),
          () => ({ newTransitVirtualInterface: other }),
          (payload) => {
            assert(false, `should be public or private`);
          }
        ),
        defaultsDeep({ connectionId })
      )(),
    method: () =>
      pipe(
        switchCase(
          // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#createPublicVirtualInterface-property
          eq(get("virtualInterfaceType"), "public"),
          "createPublicVirtualInterface",
          // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#createPrivateVirtualInterface-property
          eq(get("virtualInterfaceType"), "private"),
          "createPrivateVirtualInterface",
          // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#createTransitVirtualInterface-property
          eq(get("virtualInterfaceType"), "transit"),
          "createTransitVirtualInterface",
          (payload) => {
            assert(false, `should be public or private`);
          }
        )
      ),
    pickCreated: ({ payload }) => pipe(identity),
    // directConnectVirtualInterfaceState available
    // stateChangeError
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#updateVirtualInterfaceAttributes-property
  update: {
    method: "updateVirtualInterfaceAttributes",
    filterParams: pipe(
      all({
        fields: pickModifiable({
          name: "Direct Connect virtual interface",
          modifiable: [
            "mtu",
            "enableSiteLink",
            "prefixPoolAllocatedCountIpv4",
            "prefixPoolAllocatedCountIpv6",
            "rateLimit",
          ],
        }),
        id: pipe(get("live"), pickId),
      }),
      ({ fields, id }) => ({ ...fields, ...id })
    ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#deleteVirtualInterface-property
  destroy: {
    method: "deleteVirtualInterface",
    pickId,
    isInstanceDown: pipe(eq(get("virtualInterfaceState"), "deleted")),
  },
  getByName: getByNameCore,
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: { connection, lag, gateway },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTags({
          name,
          config,
          namespace,
          UserTags: tags,
          key: "key",
          value: "value",
        }),
      }),
      switchCase(
        () => connection,
        defaultsDeep({ connectionId: getField(connection, "connectionId") }),
        () => lag,
        defaultsDeep({ connectionId: getField(lag, "lagId") }),
        () => {
          assert(false, "need connection or lag");
        }
      ),
      when(
        () => gateway,
        defaultsDeep({
          directConnectGatewayId: getField(gateway, "directConnectGatewayId"),
        })
      )
    )(),
});

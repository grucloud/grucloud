import assert from "node:assert";
import { defaultsDeep, eq, get, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";
import { Tagger } from "./DirectConnectCommon.js";

// TODO ownerAccount managedByOther

const buildArn =
  ({ config }) =>
  ({ directConnectGatewayId }) =>
    `arn:${
      config.partition
    }:directconnect::${config.accountId()}:dx-gateway/${directConnectGatewayId}`;

const pickId = pipe(
  tap(({ directConnectGatewayId }) => {
    assert(directConnectGatewayId);
  }),
  pick(["directConnectGatewayId"])
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html
export const DirectConnectGateway = ({ cost }) => ({
  type: "Gateway",
  cost: cost.free,
  package: "direct-connect",
  client: "DirectConnect",
  propertiesDefault: {},
  omitProperties: ["directConnectGatewayArn"],
  inferName: () =>
    pipe(
      get("directConnectGatewayName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("directConnectGatewayName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("directConnectGatewayId"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {},
  ignoreErrorCodes: ["DirectConnectClientException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#describeDirectConnectGateways-property
  getById: {
    method: "describeDirectConnectGateways",
    getField: "directConnectGateways",
    pickId,
    decorate,
  },
  getList: {
    method: "describeDirectConnectGateways",
    getParam: "directConnectGateways",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#createDirectConnectGateway-property
  create: {
    method: "createDirectConnectGateway",
    pickCreated: ({ payload }) => pipe(get("directConnectGateway")),
    isInstanceUp: pipe(eq(get("directConnectGatewayState"), "available")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#updateDirectConnectGateway-property
  update: {
    method: "updateDirectConnectGateway",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html#deleteDirectConnectGateway-property
  destroy: {
    method: "deleteDirectConnectGateway",
    pickId,
    isInstanceDown: pipe(eq(get("directConnectGatewayState"), "deleted")),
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
    dependencies: {},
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
      })
    )(),
});

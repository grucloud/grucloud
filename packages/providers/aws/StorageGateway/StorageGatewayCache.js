import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe([
  tap(({ GatewayARN }) => {
    assert(GatewayARN);
  }),
  pick(["GatewayARN"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html
export const StorageGatewayCache = () => ({
  type: "Cache",
  package: "storage-gateway",
  client: "StorageGateway",
  cannotBeDeleted: () => () => true,
  propertiesDefault: {},
  omitProperties: ["GatewayARN"],
  inferName: () =>
    pipe([
      get("Name"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("Name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("GatewayARN"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "InvalidGatewayRequestException",
  ],
  dependencies: {
    gateway: {
      type: "Gateway",
      group: "StorageGateway",
      parent: true,
      dependencyId: ({ lives, config }) => pipe([get("GatewayARN")]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#describeCache-property
  getById: {
    method: "describeCache",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#describeCache-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "Gateway", group: "StorageGateway" },
          pickKey: pipe([pick(["GatewayARN"])]),
          method: "describeCache",
          config,
          decorate: ({ parent }) =>
            pipe([
              tap((params) => {
                assert(parent.GatewayARN);
              }),
              defaultsDeep({ GatewayARN: parent.GatewayARN }),
            ]),
        }),
    ])(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#addCache-property
  create: {
    method: "addCache",
    pickCreated: ({ payload }) => pipe([() => payload]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#deleteCache-property
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { gateway },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(gateway);
      }),
      () => otherProps,
      defaultsDeep({ GatewayARN: getField(gateway, "GatewayARN") }),
    ])(),
});

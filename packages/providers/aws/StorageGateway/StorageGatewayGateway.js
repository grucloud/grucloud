import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger } from "./StorageGatewayCommon.js";

const buildArn = () =>
  pipe([
    get("GatewayARN"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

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
    assign({
      LocalDisks: pipe([pickId, endpoint().listLocalDisks, get("Disks")]),
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html
export const StorageGatewayGateway = () => ({
  type: "Gateway",
  package: "storage-gateway",
  client: "StorageGateway",
  propertiesDefault: {},
  omitProperties: [
    "GatewayId",
    "GatewayARN",
    "Ec2InstanceId",
    "GatewayNetworkInterfaces",
    "GatewayState",
    "HostEnvironmentId",
    "LastSoftwareUpdate",
    "NextUpdateAvailabilityDate",
    "GatewayNetworkInterfaces",
    "LocalDisks",
    "LastSoftwareUpdate",
    "NextUpdateAvailabilityDate",
  ],
  inferName: () =>
    pipe([
      get("GatewayName"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("GatewayName"),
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
  ignoreErrorCodes: ["InvalidGatewayRequestException"],
  // Env ActivationKey
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#describeGatewayInformation-property
  getById: {
    method: "describeGatewayInformation",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#listGateways-property
  getList: {
    method: "listGateways",
    getParam: "Gateways",
    decorate: ({ getById }) => pipe([getById]),
  },

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#activateGateway-property
  create: {
    method: "activateGateway",
    pickCreated: ({ payload }) => pipe([identity]),
    // GatewayState STATE_RUNNING
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#updateGatewayInformation-property
  update: {
    method: "updateGatewayInformation",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#deleteGateway-property
  destroy: {
    method: "deleteGateway",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
    ])(),
});

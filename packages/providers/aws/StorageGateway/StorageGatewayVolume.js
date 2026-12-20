import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe(
  tap(({ VolumeARN }) => {
    assert(VolumeARN);
  }),
  pick(["VolumeARN"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html
export const StorageGatewayVolume = () => ({
  type: "Volume",
  package: "storage-gateway",
  client: "StorageGateway",
  propertiesDefault: {},
  omitProperties: ["VolumeARN"],
  dependencies: {
    gateway: {
      type: "Gateway",
      group: "StorageGateway",
      parent: true,
      dependencyId: ({ lives, config }) => pipe(get("GatewayARN")),
    },
  },
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("Arn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "InvalidGatewayRequestException",
  ],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#describeCachediSCSIVolumes-property
  getById: {
    method: "describeCachediSCSIVolumes",
    pickId: pipe(
      tap(({ VolumeARN }) => {
        assert(VolumeARN);
      }),
      ({ VolumeARN }) => ({ VolumeARNs: [VolumeARN] })
    ),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#listVolumes-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(() =>
      client.getListWithParent({
        parent: { type: "Gateway", group: "StorageGateway" },
        pickKey: pipe(pick(["GatewayARN"])),
        method: "listVolumes",
        getParam: "VolumeInfos",
        config,
        decorate: () =>
          pipe(
            tap((params) => {
              assert(true);
            })
          ),
      })
    )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#createVolume-property
  create: {
    method: "createVolume",
    pickCreated: ({ payload }) => pipe(get("Volume")),
    // TOOO attachVolume https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#attachVolume-property
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#updateVolume-property
  update: {
    method: "updateVolume",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#deleteVolume-property
  destroy: {
    // detachVolume
    method: "deleteVolume",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { gateway },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({ GatewayARN: getField(gateway, "GatewayARN") })
    )(),
});

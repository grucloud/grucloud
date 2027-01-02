import assert from "node:assert";
import { randomUUID } from "node:crypto";
import {
  and,
  assign,
  defaultsDeep,
  eq,
  first,
  get,
  identity,
  not,
  pick,
  pipe,
  split,
  tap,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { updateByOperations } from "../updateFields.js";
import { buildTags } from "../AwsCommon.js";
import { Tagger, assignTags } from "./StorageGatewayCommon.js";

const buildArn = () => get("VolumeARN");

const pickId = pipe(
  tap(({ VolumeARN }) => {
    assert(VolumeARN);
  }),
  pick(["VolumeARN"])
);

// AWS gives neither the gateway, which is in the ARN, nor the network interface at the top level
// arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB
const decorate = ({ endpoint }) =>
  pipe(
    assign({
      GatewayARN: pipe(get("VolumeARN"), split("/volume/"), first),
      NetworkInterfaceId: get("VolumeiSCSIAttributes.NetworkInterfaceId"),
    }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html
// Only the cached volumes: the stored ones have other operations
export const StorageGatewayVolume = ({ cost }) => ({
  type: "Volume",
  cost: cost.free,
  package: "storage-gateway",
  client: "StorageGateway",
  propertiesDefault: {},
  omitProperties: [
    "ClientToken",
    "GatewayARN",
    "SourceSnapshotId",
    "VolumeARN",
    "VolumeiSCSIAttributes",
  ],
  // Only used by the creation
  omitPropertiesDiff: ["KMSEncrypted", "SnapshotId", "SourceVolumeARN"],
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
      get("TargetName"),
      tap((TargetName) => {
        assert(TargetName);
      })
    ),
  // A detached volume has no TargetName
  findName: () =>
    pipe(
      ({ TargetName, VolumeId }) => TargetName ?? VolumeId,
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("VolumeARN"),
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
    getField: "CachediSCSIVolumes",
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
    pipe(
      {
        parent: { type: "Gateway", group: "StorageGateway" },
        pickKey: pipe(pick(["GatewayARN"])),
        method: "listVolumes",
        getParam: "VolumeInfos",
        config,
        decorate: getById,
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#createCachediSCSIVolume-property
  create: {
    method: "createCachediSCSIVolume",
    pickCreated: () => identity,
    isInstanceUp: and(
      get("VolumeStatus"),
      not(eq(get("VolumeStatus"), "CREATING"))
    ),
    // TOOO attachVolume https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#attachVolume-property
  },
  update: updateByOperations({
    name: "Storage Gateway volume",
    operations: [],
  }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html#deleteVolume-property
  destroy: {
    // detachVolume
    method: "deleteVolume",
    pickId,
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
    properties: { Tags, ...otherProps },
    dependencies: { gateway },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      defaultsDeep({
        GatewayARN: getField(gateway, "GatewayARN"),
        ClientToken: randomUUID(),
      })
    )(),
});

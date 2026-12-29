import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  omit,
  pick,
  pipe,
  tap,
  when,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { replaceAccountAndRegion } from "../AwsCommon.js";

import { buildTags, findNameInTagsOrId } from "../AwsCommon.js";
import { Tagger } from "./EFSCommon.js";

const pickId = pipe(pick(["FileSystemId"]));

const buildArn = () =>
  pipe(
    get("FileSystemId"),
    tap((arn) => {
      assert(arn);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EFS.html
export const EFSFileSystem = ({ compare }) => ({
  type: "FileSystem",
  package: "efs",
  client: "EFS",
  findName: findNameInTagsOrId({ findId: () => get("FileSystemId") }),
  findId: () => pipe(get("FileSystemArn")),
  ignoreErrorCodes: ["FileSystemNotFound", "BadRequest"],
  omitProperties: [
    "FileSystemArn",
    "CreationTime",
    "CreationToken",
    "FileSystemId",
    "LifeCycleState",
    "NumberOfMountTargets",
    "OwnerId",
    "SizeInBytes",
    "Name",
    "KmsKeyId",
    "AvailabilityZoneId",
  ],
  propertiesDefault: {
    Encrypted: true,
    PerformanceMode: "generalPurpose",
    FileSystemProtection: {
      ReplicationOverwriteProtection: "ENABLED",
    },
    ThroughputMode: "bursting",
  },
  compare: compare({
    filterAll: () => pipe(omit([])),
  }),
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("KmsKeyId"),
    },
  },
  filterLive: ({ providerConfig, lives }) =>
    pipe(
      when(
        get("AvailabilityZoneName"),
        assign({
          AvailabilityZoneName: pipe(
            get("AvailabilityZoneName"),
            replaceAccountAndRegion({ providerConfig, lives })
          ),
        })
      )
    ),
  getById: { method: "describeFileSystems", getField: "FileSystems", pickId },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EFS.html#describeFileSystems-property
  getList: {
    method: "describeFileSystems",
    getParam: "FileSystems",
  },
  create: {
    method: "createFileSystem",
    isInstanceUp: eq(get("LifeCycleState"), "available"),
    configIsUp: { retryCount: 40 * 12, retryDelay: 5e3 },
  },
  update: {
    method: "updateFileSystem",
    filterParams: ({ payload }) => pipe(() => payload),
  },
  destroy: {
    method: "deleteFileSystem",
    pickId,
    configIsDown: { retryCount: 40 * 12, retryDelay: 5e3 },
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
    dependencies: { kmsKey },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => kmsKey,
        defaultsDeep({
          KmsKeyId: getField(kmsKey, "Arn"),
        })
      )
    )(),
});

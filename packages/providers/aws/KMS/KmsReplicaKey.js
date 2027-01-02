import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  evolve,
  filter,
  get,
  pipe,
  tap,
  tryCatch,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { assignPolicyAccountAndRegion } from "../IAM/IAMCommon.js";
import { createEndpoint } from "../AwsCommon.js";

import { buildTags } from "../AwsCommon.js";

import {
  tagResource,
  untagResource,
  findId,
  findName,
  getById,
  getList,
  update,
  destroy,
  cannotBeDeleted,
  managedByOther,
  assignTags,
  ignoreErrorCodes,
} from "./KMSCommon.js";
import { keyItems } from "./KMSCost.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html
export const KmsReplicaKey = ({ cost }) => ({
  type: "ReplicaKey",
  cost: cost.costOf(keyItems),
  package: "kms",
  client: "KMS",
  propertiesDefault: {},
  cannotBeDeleted,
  managedByOther,
  omitProperties: [
    "AWSAccountId",
    "KeyId",
    "Arn",
    "Alias",
    "CreationDate",
    "DeletionDate",
    "KeyState",
    "CustomerMasterKeySpec",
    "MultiRegionConfiguration",
    "Origin",
    "EncryptionAlgorithms",
    "KeyManager",
    "KeySpec",
    "KeyUsage",
    "MultiRegion",
  ],
  findName,
  findId,
  ignoreErrorCodes,
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) =>
        pipe(get("MultiRegionConfiguration.PrimaryKey.Arn")),
    },
  },
  filterLive: ({ providerConfig, lives }) =>
    pipe(
      evolve({
        Policy: assignPolicyAccountAndRegion({ providerConfig, lives }),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#getReplicaKey-property
  getById,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#listKeys-property
  getList: {
    ...getList,
    transformListPost: () =>
      pipe(
        filter(
          eq(get("MultiRegionConfiguration.MultiRegionKeyType"), "REPLICA")
        )
        // only to test replicateKey when key already exists
        // filter(() => false),
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#createReplicaKey-property
  create:
    ({ config }) =>
    ({ payload, resolvedDependencies: { kmsKey } }) =>
      pipe(
        tap((id) => {
          assert(payload);
          assert(payload.Policy);
          assert(config);
          assert(config.region);
          assert(kmsKey);
          assert(kmsKey.live.KeyId);
          assert(kmsKey.resource.provider.getConfig().region);
        }),
        () => config,
        createEndpoint({
          packageName: "kms",
          entryPoint: "KMS",
          regionForce: kmsKey.resource.provider.getConfig().region,
        }),
        (endpoint) =>
          tryCatch(
            pipe(
              () => payload,
              defaultsDeep({
                KeyId: kmsKey.live.KeyId,
                ReplicaRegion: config.region,
              }),
              evolve({ Policy: JSON.stringify }),
              assignTags,
              endpoint().replicateKey
            ),
            (error) => {
              assert(error);
              //TODO throw unless AlreadyExistsException
            }
          )()
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#updateReplicaKey-property
  update,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#deleteReplicaKey-property
  destroy,
  getByName: getByNameCore,
  tagger: ({ config }) => ({
    tagResource,
    untagResource,
  }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});

import assert from "node:assert";
import {
  and,
  defaultsDeep,
  eq,
  evolve,
  filterOut,
  get,
  isEmpty,
  isIn,
  map,
  omit,
  pick,
  pipe,
  set,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
  reject,
  startsWith,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { assignPolicyAccountAndRegion } from "../IAM/IAMCommon.js";

import {
  tagResource,
  untagResource,
  pickId,
  findId,
  findName,
  isInstanceUp,
  getById,
  getList,
  update,
  destroy,
  cannotBeDeleted,
  managedByOther,
  putKeyPolicy,
  assignTags,
  ignoreErrorCodes,
} from "./KMSCommon.js";
import { keyItems } from "./KMSCost.js";

const isServiceKey = pipe(get("name"), startsWith("alias/aws/"));

const isDefaultAlias = and(get("isDefault"), isServiceKey);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#createAlias-property
const createAlias = ({ endpoint, name }) =>
  pipe(
    pickId,
    ({ KeyId }) => ({ AliasName: `alias/${name}`, TargetKeyId: KeyId }),
    endpoint().createAlias
  );

// The key of an AWS service, alias/aws/xray for instance, does not exist in a new account.
// AWS creates it when its alias is described.
// https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html
const getByNameOrCreateDefault = (client) => (params) =>
  pipe(
    params,
    getByNameCore(client),
    when(
      and(isEmpty, () => isDefaultAlias(params)),
      pipe(
        () => ({ KeyId: params.name }),
        client.getById(params),
        unless(isEmpty, set("Alias", params.name))
      )
    )
  );

// Before waiting for a key which is readOnly
const createReadOnly = ({ endpoint }) =>
  tap.if(
    isServiceKey,
    tryCatch(
      pipe(
        ({ name }) => ({ KeyId: name }),
        (params) => endpoint().describeKey(params)
      ),
      // The service may create the key later
      unless(pipe(get("name"), isIn(ignoreErrorCodes)), reject)
    )
  );

export const KmsKey = ({ cost }) => ({
  type: "Key",
  cost: cost.costOf(keyItems),
  package: "kms",
  client: "KMS",
  cannotBeDeleted,
  managedByOther,
  // The update enables and disables the key
  keepProperties: ["Enabled"],
  omitProperties: [
    "Alias",
    "CustomerMasterKeySpec",
    "Origin",
    "EncryptionAlgorithms",
    "KeyId",
  ],
  propertiesDefault: {
    Enabled: true,
    KeySpec: "SYMMETRIC_DEFAULT",
    // You cannot specify KeySpec and CustomerMasterKeySpec in the same request. CustomerMasterKeySpec is deprecated
    //CustomerMasterKeySpec: "SYMMETRIC_DEFAULT",
    MultiRegion: false,
    Origin: "AWS_KMS",
    Description: "",
    KeyUsage: "ENCRYPT_DECRYPT",
  },
  filterLive: ({ providerConfig, lives }) =>
    switchCase(
      eq(get("KeyManager"), "AWS"),
      () => ({}),
      pipe(
        //TODO no pick
        pick(["Enabled", "Description", "Policy", "MultiRegion"]),
        evolve({
          Policy: assignPolicyAccountAndRegion({ providerConfig, lives }),
        })
      )
    ),
  findName,
  findId,
  ignoreErrorCodes,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#describeKey-property
  getById,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#listKeys-property
  getList: {
    ...getList,
    transformListPost: () =>
      pipe(
        filterOut(
          eq(get("MultiRegionConfiguration.MultiRegionKeyType"), "REPLICA")
        )
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#createKey-property
  create: {
    isInstanceUp,
    method: "createKey",
    filterPayload: pipe(omit(["Policy"]), assignTags),
    pickCreated: () => pipe(get("KeyMetadata")),
    postCreate: ({ endpoint, name, payload }) =>
      pipe(
        tap(createAlias({ endpoint, name })),
        tap(putKeyPolicy({ endpoint, payload }))
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#updateMyResource-property
  update,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/KMS.html#deleteMyResource-property
  destroy,
  getByName: getByNameOrCreateDefault,
  createReadOnly,
  tagger: ({ config }) => ({
    tagResource,
    untagResource,
  }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({
          config,
          namespace,
          name,
          UserTags: Tags,
        }),
      })
    )(),
});

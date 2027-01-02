import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  eq,
  get,
  gt,
  lt,
  not,
  objOf,
  omit,
  pick,
  pipe,
  tap,
  when,
} from "riocuru";
import { buildTags } from "../AwsCommon.js";
import { updateByOperations } from "../updateFields.js";

import { tagResource, untagResource, assignTags } from "./KinesisCommon.js";
import { streamItems } from "./KinesisCost.js";

const pickId = pipe(pick(["StreamName"]));

const DEFAULTS = {
  StreamModeDetails: {
    StreamMode: "PROVISIONED",
  },
  EncryptionType: "NONE",
  RetentionPeriodHours: 24,
};

// AWS chooses the number of shards of an on-demand stream
const omitShardCount = when(
  eq(get("StreamModeDetails.StreamMode"), "ON_DEMAND"),
  omit(["ShardCount"])
);

// The shards of describeStream are limited to 100, and have the closed ones
const assignShardCount = ({ endpoint }) =>
  assign({
    ShardCount: pipe(
      pickId,
      endpoint().describeStreamSummary,
      get("StreamDescriptionSummary.OpenShardCount")
    ),
  });

const getRetention = get(
  "payload.RetentionPeriodHours",
  DEFAULTS.RetentionPeriodHours
);

const toRetentionParams = all({
  StreamName: get("live.StreamName"),
  RetentionPeriodHours: getRetention,
});

const isEncrypted = eq(get("payload.EncryptionType"), "KMS");

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html
export const KinesisStream = ({ compare, cost }) => ({
  type: "Stream",
  cost: cost.costOf(streamItems),
  package: "kinesis",
  client: "Kinesis",
  inferName: () => get("StreamName"),
  findName: () => pipe(get("StreamName")),
  findId: () => pipe(get("StreamARN")),
  // Not in createStream, the update changes them
  keepProperties: ["RetentionPeriodHours", "EncryptionType", "KeyId"],
  propertiesDefault: DEFAULTS,
  compare: compare({ filterAll: () => omitShardCount }),
  filterLive: () => omitShardCount,
  getByName: ({ getList, endpoint, getById }) =>
    pipe(({ name }) => ({ StreamName: name }), getById({})),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#describeStream-property
  getById: {
    method: "describeStream",
    pickId,
    getField: "StreamDescription",
    decorate: ({ endpoint }) =>
      pipe(assignTags({ endpoint }), assignShardCount({ endpoint })),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#listStreams-property
  getList: {
    method: "listStreams",
    getParam: "StreamNames",
    decorate: ({ getById }) => pipe(objOf("StreamName"), getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#createStream-property
  create: {
    method: "createStream",
    pickCreated: ({ payload }) => pipe(() => payload),
    // AWS wants a map of tags here, they are added by postCreate
    filterPayload: omit(["EnhancedMonitoring", "Tags"]),
    isInstanceUp: eq(get("StreamStatus"), "ACTIVE"),
    postCreate:
      ({ endpoint }) =>
      (live) =>
        pipe(() => live, get("Tags"), tagResource({ endpoint })({ live }))(),
  },
  update: updateByOperations({
    name: "Kinesis stream",
    isInstanceUp: eq(get("StreamStatus"), "ACTIVE"),
    operations: [
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#updateStreamMode-property
      {
        fields: ["StreamModeDetails"],
        method: "updateStreamMode",
        toParams: all({
          StreamARN: get("live.StreamARN"),
          StreamModeDetails: get(
            "payload.StreamModeDetails",
            DEFAULTS.StreamModeDetails
          ),
        }),
      },
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#updateShardCount-property
      {
        fields: ["ShardCount"],
        method: "updateShardCount",
        toParams: all({
          StreamName: get("live.StreamName"),
          TargetShardCount: get("payload.ShardCount"),
          ScalingType: () => "UNIFORM_SCALING",
        }),
      },
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#increaseStreamRetentionPeriod-property
      {
        fields: ["RetentionPeriodHours"],
        isUsed: gt(getRetention, get("live.RetentionPeriodHours")),
        method: "increaseStreamRetentionPeriod",
        toParams: toRetentionParams,
      },
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#decreaseStreamRetentionPeriod-property
      {
        fields: ["RetentionPeriodHours"],
        isUsed: lt(getRetention, get("live.RetentionPeriodHours")),
        method: "decreaseStreamRetentionPeriod",
        toParams: toRetentionParams,
      },
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#startStreamEncryption-property
      {
        fields: ["EncryptionType", "KeyId"],
        isUsed: isEncrypted,
        method: "startStreamEncryption",
        toParams: all({
          StreamName: get("live.StreamName"),
          EncryptionType: () => "KMS",
          KeyId: get("payload.KeyId"),
        }),
      },
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#stopStreamEncryption-property
      {
        fields: ["EncryptionType", "KeyId"],
        isUsed: not(isEncrypted),
        method: "stopStreamEncryption",
        toParams: all({
          StreamName: get("live.StreamName"),
          EncryptionType: () => "KMS",
          KeyId: get("live.KeyId"),
        }),
      },
    ],
  }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#deleteStream-property
  destroy: {
    method: "deleteStream",
    pickId,
    //EnforceConsumerDeletion
  },
  tagger: ({ config }) => ({ tagResource, untagResource }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});

import assert from "node:assert";
import { append, defaultsDeep, eq, get, pick, pipe, tap } from "riocuru";

import { getByNameCore, buildTagsObject } from "@grucloud/core/Common.js";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { ConsumerTagger, assignConsumerTags } from "./KinesisCommon.js";
import { consumerItems } from "./KinesisCost.js";

const buildArn = () => get("ConsumerARN");

const pickId = pipe(
  pick(["StreamARN", "ConsumerName", "ConsumerARN"]),
  tap(({ StreamARN, ConsumerARN }) => {
    assert(StreamARN);
    assert(ConsumerARN);
  })
);

const decorate = ({ endpoint, config, live }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
      assert(live.StreamARN);
    }),
    defaultsDeep({ StreamARN: live.StreamARN }),
    assignConsumerTags({ buildArn: buildArn(), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html
export const KinesisStreamConsumer = ({ cost }) => ({
  type: "StreamConsumer",
  cost: cost.costWith(consumerItems),
  package: "kinesis",
  client: "Kinesis",
  inferName:
    ({ dependenciesSpec: { stream } }) =>
    ({ ConsumerName }) =>
      pipe(
        tap((params) => {
          assert(stream);
          assert(ConsumerName);
        }),
        () => `${stream}::${ConsumerName}`
      )(),
  findName:
    ({ lives, config }) =>
    ({ ConsumerName, StreamARN }) =>
      pipe(
        tap((params) => {
          assert(StreamARN);
          assert(ConsumerName);
        }),
        () => StreamARN,
        lives.getById({
          type: "Stream",
          group: "Kinesis",
          providerName: config.providerName,
        }),
        get("name"),
        tap((name) => {
          assert(name);
        }),
        append(`::${ConsumerName}`)
      )(),

  findId: () => pipe(get("ConsumerARN")),
  omitProperties: ["StreamARN"],
  dependencies: {
    stream: {
      type: "Stream",
      group: "Kinesis",
      parent: true,
      dependencyId: () =>
        pipe(
          get("StreamARN"),
          tap((StreamARN) => {
            assert(StreamARN);
          })
        ),
    },
  },
  propertiesDefault: {},
  getByName: getByNameCore,
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#describeStreamConsumer-property
  getById: {
    method: "describeStreamConsumer",
    pickId,
    getField: "ConsumerDescription",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#listStreamConsumers-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Stream", group: "Kinesis" },
        pickKey: pipe(
          pick(["StreamARN"]),
          tap(({ StreamARN }) => {
            assert(StreamARN);
          })
        ),
        method: "listStreamConsumers",
        getParam: "Consumers",
        config,
        decorate: ({ endpoint, parent }) =>
          pipe(
            tap((params) => {
              assert(parent.StreamARN);
            }),
            decorate({ endpoint, live: parent })
          ),
      },
      client.getListWithParent
    ),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#registerStreamConsumer-property
  create: {
    method: "registerStreamConsumer",
    pickCreated: ({ payload }) => pipe(get("Consumer"), defaultsDeep(payload)),
    isInstanceUp: eq(get("ConsumerStatus"), "ACTIVE"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#deregisterStreamConsumer-property
  destroy: {
    method: "deregisterStreamConsumer",
    pickId,
  },
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    ConsumerTagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { stream },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(stream);
        assert(otherProps.ConsumerName);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      }),
      defaultsDeep({ StreamARN: getField(stream, "StreamARN") })
    )(),
});

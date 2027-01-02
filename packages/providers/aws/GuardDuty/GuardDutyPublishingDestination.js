import assert from "node:assert";
import {
  append,
  defaultsDeep,
  eq,
  first,
  get,
  identity,
  pick,
  pipe,
  tap,
  when,
  replace,
  split,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore, buildTagsObject } from "@grucloud/core/Common.js";
import { ignoreErrorMessages, Tagger } from "./GuardDutyCommon.js";

const buildArn =
  ({ config }) =>
  ({ DetectorId, DestinationId }) =>
    `arn:${config.partition}:guardduty:${
      config.region
    }:${config.accountId()}:detector/${DetectorId}/publishingDestination/${DestinationId}`;

const pickId = pipe(
  tap(({ DetectorId, DestinationId }) => {
    assert(DetectorId);
    assert(DestinationId);
  }),
  pick(["DetectorId", "DestinationId"])
);

const decorate = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    defaultsDeep({ DetectorId: live.DetectorId })
  );

const findDestinationName = pipe(
  get("DestinationProperties.DestinationArn"),
  tap((DestinationArn) => {
    assert(DestinationArn);
  }),
  replace("arn:aws:s3:::", "")
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html
export const GuardDutyPublishingDestination = ({ cost }) => ({
  type: "PublishingDestination",
  cost: cost.free,
  package: "guardduty",
  client: "GuardDuty",
  propertiesDefault: { DestinationType: "S3" },
  omitProperties: ["DetectorId", "DestinationProperties.KmsKeyArn"],
  inferName:
    ({ dependenciesSpec: { detector } }) =>
    (live) =>
      pipe(
        tap((params) => {
          assert(detector);
        }),
        () => `${detector}::${findDestinationName(live)}`
      )(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        () => live,
        get("DetectorId"),
        tap((id) => {
          assert(id);
        }),
        lives.getById({
          type: "Detector",
          group: "GuardDuty",
          providerName: config.providerName,
        }),
        get("name"),
        tap((name) => {
          assert(name);
        }),
        append("::"),
        append(findDestinationName(live))
      )(),
  findId:
    () =>
    ({ DetectorId, Name }) =>
      pipe(() => `${DetectorId}::${Name}`)(),
  dependencies: {
    detector: {
      type: "Detector",
      group: "GuardDuty",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("DetectorId"),
          tap((id) => {
            assert(id);
          })
        ),
    },
    kmsKey: {
      type: "Key",
      group: "KMS",
      dependencyId: ({ lives, config }) =>
        get("DestinationProperties.KmsKeyArn"),
    },
    s3Bucket: {
      type: "Bucket",
      group: "S3",
      dependencyId: ({ lives, config }) =>
        pipe(findDestinationName, split("/"), first),
    },
  },
  ignoreErrorCodes: ["BadRequestException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#describePublishingDestination-property
  getById: {
    method: "describePublishingDestination",
    pickId,
    decorate,
    ignoreErrorMessages,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#listPublishingDestinations-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Detector", group: "GuardDuty" },
        pickKey: pipe(pick(["DetectorId"])),
        method: "listPublishingDestinations",
        getParam: "Destinations",
        config,
        decorate: ({ parent }) =>
          pipe(
            tap(({ DestinationId }) => {
              assert({ DestinationId });
              assert(parent.DetectorId);
            }),
            ({ DestinationId }) => ({
              DestinationId,
              DetectorId: parent.DetectorId,
            }),
            getById({})
          ),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#createPublishingDestination-property
  create: {
    method: "createPublishingDestination",
    pickCreated: ({ payload }) => pipe(identity, defaultsDeep(payload)),
    shouldRetryOnExceptionMessages: [
      "The request failed because the resource folder specified in the destinationArn parameter does not exist",
    ],
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html#deletePublishingDestination-property
  destroy: {
    method: "deletePublishingDestination",
    pickId,
    ignoreErrorMessages,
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
    dependencies: { detector, kmsKey },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(detector);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      }),
      defaultsDeep({
        DetectorId: getField(detector, "DetectorId"),
      }),
      when(
        () => kmsKey,
        defaultsDeep({
          DestinationProperties: {
            KmsKeyArn: getField(kmsKey, "Arn"),
          },
        })
      )
    )(),
});

import assert from "node:assert";
import { defaultsDeep, eq, get, identity, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger, assignTags, setup } from "./MediaConvertCommon.js";

const cannotBeDeleted = () => pipe(eq(get("Name"), "Default"));

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ Name }) => {
    assert(Name);
  }),
  pick(["Name"])
);

const decorate = ({ endpoint, config, endpointConfig }) =>
  pipe(
    tap((params) => {
      assert(endpointConfig);
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint, endpointConfig })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConvert.html
export const MediaConvertQueue = () => ({
  type: "Queue",
  package: "mediaconvert",
  client: "MediaConvert",
  propertiesDefault: {},
  omitProperties: [
    "Arn",
    "CreatedAt",
    "LastUpdated",
    "ProgressingJobsCount",
    "Status",
    "SubmittedJobsCount",
    "Type",
    "ConcurrentJobs",
    "MaximumConcurrentFeeds",
    "ServiceOverrides",
  ],
  setup,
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
  cannotBeDeleted,
  managedByOther: cannotBeDeleted,
  ignoreErrorCodes: ["NotFoundException"],
  getEndpointConfig: identity,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConvert.html#getQueue-property
  getById: {
    getEndpointConfig: identity,
    method: "getQueue",
    getField: "Queue",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConvert.html#listQueues-property
  getList: {
    getEndpointConfig: identity,
    method: "listQueues",
    getParam: "Queues",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConvert.html#createQueue-property
  create: {
    getEndpointConfig: identity,
    method: "createQueue",
    pickCreated: ({ payload }) => pipe(get("Queue")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConvert.html#updateQueue-property
  update: {
    getEndpointConfig: identity,
    method: "updateQueue",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConvert.html#deleteQueue-property
  destroy: {
    getEndpointConfig: identity,
    method: "deleteQueue",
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
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      })
    )(),
});

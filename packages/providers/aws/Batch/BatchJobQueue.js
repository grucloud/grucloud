import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  map,
  pipe,
  pluck,
  tap,
  when,
} from "riocuru";
import { retryCall } from "@grucloud/core/Retry.js";
import { buildTagsObject, omitIfEmpty } from "@grucloud/core/Common.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { replaceWithName } from "@grucloud/core/Common.js";

import { Tagger } from "./BatchCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const buildArn = () => get("jobQueueArn");

export const BatchJobQueue = ({}) => ({
  type: "JobQueue",
  package: "batch",
  client: "Batch",
  inferName: () => get("jobQueueName"),
  findName: () => pipe(get("jobQueueName")),
  findId: () => pipe(get("jobQueueArn")),
  propertiesDefault: {
    state: "ENABLED",
  },
  omitProperties: [
    "status",
    "statusReason",
    "jobQueueArn",
    "schedulingPolicyArn",
    // AWS deduces it from the compute environments.
    "jobQueueType",
  ],

  dependencies: {
    computeEnvironments: {
      type: "ComputeEnvironment",
      group: "Batch",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("computeEnvironmentOrder"), pluck("computeEnvironment")),
    },
    schedulingPolicy: {
      type: "SchedulingPolicy",
      group: "Batch",
      dependencyId: ({ lives, config }) => pipe(get("schedulingPolicyArn")),
    },
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        computeEnvironmentOrder: pipe(
          get("computeEnvironmentOrder"),
          map(
            assign({
              computeEnvironment: pipe(
                get("computeEnvironment"),
                replaceWithName({
                  groupType: "Batch::ComputeEnvironment",
                  path: "id",
                  providerConfig,
                  lives,
                })
              ),
            })
          )
        ),
      }),
      omitIfEmpty(["jobStateTimeLimitActions", "serviceEnvironmentOrder"])
    ),
  getByName: getByNameCore,
  ignoreErrorCodes: ["ClientException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#describeJobQueues-property
  getById: {
    method: "describeJobQueues",
    pickId: pipe(({ jobQueueName }) => ({
      jobQueues: [jobQueueName],
    })),
    getField: "jobQueues",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#describeJobQueues-property
  getList: {
    method: "describeJobQueues",
    getParam: "jobQueues",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#createJobQueue-property
  create: {
    method: "createJobQueue",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: eq(get("status"), "VALID"),
    isInstanceError: eq(get("status"), "INVALID"),
    getErrorMessage: get("statusReason", "failed"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#updateJobQueue-property
  update: {
    method: "updateJobQueue",
    filterParams: ({ payload: { jobQueueName, ...other }, live }) =>
      pipe(() => ({ jobQueue: jobQueueName, ...other }))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#deleteJobQueue-property
  destroy: {
    preDestroy: ({ endpoint, getById }) =>
      tap((live) =>
        pipe(
          () => ({
            jobQueue: live.jobQueueName,
            state: "DISABLED",
          }),
          endpoint().updateJobQueue,
          () => ({
            name: `describeJobQueues`,
            fn: pipe(() => live, getById),
            isExpectedResult: eq(get("status"), "VALID"),
          }),
          retryCall
        )()
      ),
    method: "deleteJobQueue",
    pickId: ({ jobQueueName }) => ({
      jobQueue: jobQueueName,
    }),
  },
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: { schedulingPolicy },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      }),
      when(
        () => schedulingPolicy,
        assign({
          schedulingPolicyArn: pipe(() => getField(schedulingPolicy, "arn")),
        })
      )
    )(),
});

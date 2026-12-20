import assert from "node:assert";
import { defaultsDeep, get, identity, pick, pipe, tap } from "riocuru";
import { buildTagsObject } from "@grucloud/core/Common.js";
import { getByNameCore } from "@grucloud/core/Common.js";

import { Tagger } from "./BatchCommon.js";

const buildArn = () => get("arn");

export const BatchSchedulingPolicy = ({}) => ({
  type: "SchedulingPolicy",
  package: "batch",
  client: "Batch",
  inferName: () => get("name"),
  findName: () => pipe(get("name")),
  findId: () => pipe(get("arn")),
  getByName: getByNameCore,
  omitProperties: ["arn"],
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#describeSchedulingPolicies-property
  getById: {
    method: "describeSchedulingPolicies",
    pickId: pipe(
      tap((params) => {
        assert(true);
      }),
      ({ arn }) => ({
        arns: [arn],
      })
    ),
    getField: "schedulingPolicies",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#listSchedulingPolicies-property
  getList: {
    method: "listSchedulingPolicies",
    getParam: "schedulingPolicies",
    decorate: ({ getById }) => getById,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#createSchedulingPolicy-property
  create: {
    method: "createSchedulingPolicy",
    pickCreated: ({ payload }) => identity,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#updateSchedulingPolicy-property
  update: {
    method: "updateSchedulingPolicy",
    filterParams: ({ payload, live }) =>
      pipe(() => payload, defaultsDeep({ arn: live.arn }))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Batch.html#deleteSchedulingPolicy-property
  destroy: {
    method: "deleteSchedulingPolicy",
    pickId: pick(["arn"]),
  },
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      })
    )(),
});

import assert from "node:assert";
import { defaultsDeep, get, identity, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./QuickSightCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ TemplateId, AwsAccountId }) => {
    assert(TemplateId);
    assert(AwsAccountId);
  }),
  pick(["TemplateId", "AwsAccountId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
      assert(config);
    }),
    assignTags({ buildArn: buildArn(config), endpoint }),
    defaultsDeep({ AwsAccountId: config.accountId() })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html
export const QuickSightTemplate = () => ({
  type: "Template",
  package: "quicksight",
  client: "QuickSight",
  propertiesDefault: {},
  omitProperties: [
    "Arn",
    "CreatedTime",
    "LastUpdatedTime",
    "Version",
    "AwsAccountId",
  ],
  inferName: () =>
    pipe(
      get("TemplateId"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("TemplateId"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("TemplateId"),
      tap((id) => {
        assert(id);
      })
    ),

  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "UnsupportedUserEditionException",
  ],
  dependencies: {},
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#describeTemplate-property
  getById: {
    method: "describeTemplate",
    getField: "Template",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#listTemplates-property
  getList: {
    enhanceParams:
      ({ config }) =>
      () => ({ AwsAccountId: config.accountId() }),
    method: "listTemplates",
    getParam: "TemplateSummaryList",
    decorate: ({ getById, config }) =>
      pipe(defaultsDeep({ AwsAccountId: config.accountId() }), getById),
    ignoreErrorCodes: ["UnsupportedUserEditionException"],
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#createTemplate-property
  create: {
    method: "createTemplate",
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#updateTemplate-property
  update: {
    method: "updateTemplate",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#deleteTemplate-property
  destroy: {
    method: "deleteTemplate",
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
        AwsAccountId: config.accountId(),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});

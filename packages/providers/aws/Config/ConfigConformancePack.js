import assert from "node:assert";
import {
  applyTo,
  assign,
  defaultsDeep,
  get,
  pick,
  pipe,
  tap,
  when,
  omit,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";

import {
  conformancePackdependencies,
  conformanceDecorate,
  conformanceCreate,
  Tagger,
  assignTags,
} from "./ConfigServiceCommon.js";
import { buildTags } from "../AwsCommon.js";

const buildArn = () => get("ConformancePackArn");

const pickId = pipe(
  tap(({ ConformancePackName }) => {
    assert(ConformancePackName);
  }),
  pick(["ConformancePackName"])
);

const decorateStatus = conformanceDecorate({
  describeConformancePackStatus: "describeConformancePackStatus",
  ConformancePackStatusDetails: "ConformancePackStatusDetails",
});

const readTags = ({ endpoint }) =>
  assignTags({ buildArn: buildArn(), endpoint });

const decorate = (params) => (live) =>
  pipe(params, decorateStatus, applyTo(live), readTags(params));

export const ConfigConformancePack = ({}) => ({
  type: "ConformancePack",
  package: "config-service",
  client: "ConfigService",
  inferName: () => get("ConformancePackName"),
  findName: () => pipe(get("ConformancePackName")),
  findId: () => pipe(get("ConformancePackName")),
  ignoreErrorCodes: ["NoSuchConformancePackException"],
  propertiesDefault: {},
  omitProperties: [
    "ConformancePackState",
    "ConformancePackStatusReason",
    "LastUpdateCompletedTime",
    "StackArn",
    "Rules[].ComplianceType",
    "Rules[].Controls",
  ],
  dependencies: conformancePackdependencies,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeConformancePacks-property
  getById: {
    method: "describeConformancePacks",
    pickId: pipe(
      tap(({ ConformancePackName }) => {
        assert(ConformancePackName);
      }),
      ({ ConformancePackName }) => ({
        ConformancePackNames: [ConformancePackName],
      })
    ),
    getField: "ConformancePackDetails",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeConformancePacks-property
  getList: {
    method: "describeConformancePacks",
    getParam: "ConformancePackDetails",
    decorate,
  },
  create: conformanceCreate({ putConformancePack: "putConformancePack" }),
  update: {
    method: "putConformancePack",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, omit(["Tags"]))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#deleteConformancePack-property
  destroy: {
    method: "deleteConformancePack",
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
    dependencies: { s3BucketDelivery, s3BucketTemplate },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => s3BucketDelivery,
        assign({ DeliveryS3Bucket: () => s3BucketDelivery.config.Name })
      ),
      when(
        () => s3BucketTemplate,
        assign({ TemplateS3Uri: () => s3BucketTemplate.config.Name })
      )
    )(),
});

import assert from "node:assert";
import {
  applyTo,
  assign,
  defaultsDeep,
  eq,
  get,
  isIn,
  map,
  pick,
  pipe,
  replace,
  tap,
  when,
  omit,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";

import {
  conformancePackdependencies,
  readConformanceStatus,
  stringifyTemplate,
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

const pickNames = ({ ConformancePackName }) => ({
  ConformancePackNames: [ConformancePackName],
});

const decorateStatus = readConformanceStatus({
  method: "describeConformancePackStatus",
  field: "ConformancePackStatusDetails",
  pickNames,
});

const isInstanceUp = pipe(
  get("ConformancePackState"),
  isIn(["CREATE_COMPLETE", "UPDATE_COMPLETE"])
);

const toStackName = ({ ConformancePackName, ConformancePackId }) =>
  `awsconfigconforms-${ConformancePackName}-${ConformancePackId}`;

// AWS does not give the template: it is the one of the stack of the pack
const assignTemplate = ({ lives, config }) =>
  assign({
    TemplateBody: ({ ConformancePackId, ...live }) =>
      pipe(
        { ConformancePackId, ...live },
        toStackName,
        lives.getByName({
          type: "Stack",
          group: "CloudFormation",
          providerName: config.providerName,
        }),
        get("live.TemplateBody"),
        // CloudFormation appends the conformance pack ID to rule names.
        map.deep(
          when(
            eq((value, key) => key, "ConfigRuleName"),
            replace(`-${ConformancePackId}`, "")
          )
        )
      ),
  });

const readTags = ({ endpoint }) =>
  assignTags({ buildArn: buildArn(), endpoint });

const decorate = (params) => (live) =>
  pipe(
    params,
    decorateStatus,
    applyTo(live),
    assignTemplate(params),
    readTags(params)
  );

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
    // Never given by AWS
    "TemplateS3Uri",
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
      pickNames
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
  create: {
    method: "putConformancePack",
    filterPayload: stringifyTemplate,
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp,
    isInstanceError: pipe(get("ConformancePackState"), isIn(["CREATE_FAILED"])),
    getErrorMessage: get("ConformancePackStatusReason", "FAILED"),
  },
  update: {
    method: "putConformancePack",
    filterParams: pipe(get("payload"), omit(["Tags"]), stringifyTemplate),
    isInstanceUp,
    // The stacks are not read again during an update: the live template is still the old one
    filterAll: () => omit(["TemplateBody"]),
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
    dependencies: { s3BucketDelivery },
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
      )
    )(),
});

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign, map, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when, pluck } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger } from "./SSMCommon.js";

const buildArn = () => get("AssociationId");

const pickId = pipe([
  pick(["AssociationId"]),
  tap(({ AssociationId }) => {
    assert(AssociationId);
  }),
]);

const decorate = ({ endpoint }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assign({
      Tags: tryCatch(
        pipe([
          ({ AssociationId }) => ({
            ResourceId: AssociationId,
            ResourceType: "Association",
          }),
          endpoint().listTagsForResource,
          get("TagList"),
        ]),
        (error) =>
          pipe([
            tap((params) => {
              assert(error);
            }),
            () => [],
          ])()
      ),
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSM.html
export const SSMAssociation = () => ({
  type: "Association",
  package: "ssm",
  client: "SSM",
  findName: () => get("AssociationName"),
  findId: () =>
    pipe([
      get("AssociationId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  inferName: () => get("AssociationName"),
  propertiesDefault: { RegistrationLimit: 1 },
  omitProperties: [
    "AssociationId",
    "LastExecutionDate",
    "Overview",
    "LastSuccessfulExecutionDate",
    "LastUpdateAssociationDate",
    "Date",
    "AssociationVersion",
    "DocumentVersion",
  ],
  ignoreErrorCodes: ["AssociationDoesNotExist"],
  dependencies: {
    alarms: {
      type: "MetricAlarm",
      group: "CloudWatch",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe([
          get("AlarmConfiguration.Alarms"),
          pluck("Name"),
          map(
            lives.getByName({
              type: "MetricAlarm",
              group: "CloudWatch",
              providerName: config.providerName,
            })
          ),
        ]),
    },
    document: {
      type: "Document",
      group: "SSM",
      dependencyId: () => get("Name"),
    },
    s3Bucket: {
      type: "Bucket",
      group: "S3",
      dependencyId: ({ lives, config }) =>
        get("OutputLocation.S3Location.OutputS3BucketName"),
    },
  },
  getById: {
    pickId,
    method: "describeAssociation",
    getField: "AssociationDescription",
    decorate,
  },
  getList: {
    method: "listAssociations",
    getParam: "Associations",
    decorate: ({ getById }) => pipe([getById]),
  },
  create: {
    method: "createAssociation",
    pickCreated: ({ payload }) => get("AssociationDescription"),
  },
  destroy: { method: "deleteAssociation", pickId },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn(config),
      additionalParams: pipe([() => ({ ResourceType: "Association" })]),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { document },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(true);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(() => document, assign({ Name: () => getField(document, "Arn") })),
    ])(),
});

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";
import { Tagger, assignTags } from "./AppRunnerCommon.js";

const cannotBeDeleted = () =>
  pipe([eq(get("AutoScalingConfigurationName"), "DefaultConfiguration")]);

const buildArn = () =>
  pipe([
    get("AutoScalingConfigurationArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  pick(["AutoScalingConfigurationArn"]),
  tap(({ AutoScalingConfigurationArn }) => {
    assert(AutoScalingConfigurationArn);
  }),
]);

const decorate = ({ endpoint }) =>
  pipe([assignTags({ endpoint, buildArn: buildArn() })]);

const findName = () =>
  pipe([
    get("AutoScalingConfigurationName"),
    tap((name) => {
      assert(name);
    }),
  ]);

export const AppRunnerAutoScalingConfiguration = ({ compare }) => ({
  type: "AutoScalingConfiguration",
  package: "apprunner",
  client: "AppRunner",
  ignoreErrorCodes: ["ResourceNotFoundException"],
  findName,
  inferName: findName,
  findId: () =>
    pipe([
      get("AutoScalingConfigurationArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  cannotBeDeleted,
  managedByOther: cannotBeDeleted,
  dependencies: {},
  propertiesDefault: {},
  omitProperties: [
    "AutoScalingConfigurationArn",
    "Status",
    "CreatedAt",
    "DeletedAt",
  ],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppRunner.html#describeAutoScalingConfiguration-property
  getById: {
    method: "describeAutoScalingConfiguration",
    pickId,
    getField: "AutoScalingConfiguration",
    decorate,
  },
  getList: {
    method: "listAutoScalingConfigurations",
    getParam: "AutoScalingConfigurationSummaryList",
    decorate: ({ getById, endpoint }) => pipe([getById]),
  },
  create: {
    method: "createAutoScalingConfiguration",
    pickCreated: ({ payload }) => pipe([get("AutoScalingConfiguration")]),
  },
  // No Update
  destroy: {
    method: "deleteAutoScalingConfiguration",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies,
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, namespace, config, UserTags: Tags }),
      }),
    ])(),
});

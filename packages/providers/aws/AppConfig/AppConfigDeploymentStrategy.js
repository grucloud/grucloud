import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, callProp, identity } = rubicoX;
import { buildTagsObject } from "@grucloud/core/Common.js";
import { getByNameCore } from "@grucloud/core/Common.js";

import { Tagger, assignTags } from "./AppConfigCommon.js";

const pickId = pipe([({ Id }) => ({ DeploymentStrategyId: Id })]);

const buildArn = ({ config }) =>
  pipe([
    tap(({ Id }) => {
      assert(Id);
      assert(config.region);
    }),
    ({ Id }) =>
      `arn:${config.partition}:appconfig:${
        config.region
      }:${config.accountId()}:deploymentstrategy/${Id}`,
  ]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(config);
    }),
    assignTags({ buildArn: buildArn({ config }), endpoint }),
  ]);

const managedByOther = () =>
  pipe([get("Name"), callProp("startsWith", "AppConfig.")]);

export const AppConfigDeploymentStrategy = () => ({
  type: "DeploymentStrategy",
  package: "appconfig",
  client: "AppConfig",
  omitProperties: ["Id"],
  inferName: () => get("Name"),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  findName: () => pipe([get("Name")]),
  findId: () => pipe([get("Id")]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#getDeploymentStrategy-property
  getById: {
    method: "getDeploymentStrategy",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#listDeploymentStrategies-property
  getList: {
    method: "listDeploymentStrategies",
    getParam: "Items",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#createDeploymentStrategy-property
  create: {
    method: "createDeploymentStrategy",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#updateDeploymentStrategy-property
  update: {
    method: "updateDeploymentStrategy",
    filterParams: ({ payload, live }) =>
      pipe([() => payload, defaultsDeep({ DeploymentStrategyId: live.Id })])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#deleteDeploymentStrategy-property
  destroy: {
    method: "deleteDeploymentStrategy",
    pickId,
  },
  managedByOther,
  cannotBeDeleted: managedByOther,
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      }),
    ])(),
});

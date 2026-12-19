import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap, eq, get, assign, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;
import { getByNameCore, buildTagsObject } from "@grucloud/core/Common.js";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { Tagger, ignoreErrorCodes } from "./ApiGatewayV2Common.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html

const pickId = pipe([pick(["VpcLinkId"])]);

const buildArn =
  ({ config }) =>
  ({ VpcLinkId }) =>
    `arn:${config.partition}:apigateway:${config.region}::/vpclinks/${VpcLinkId}`;

export const ApiGatewayV2VpcLink = ({ spec, config }) => ({
  type: "VpcLink",
  package: "apigatewayv2",
  client: "ApiGatewayV2",
  inferName: () => get("Name"),
  findName: () => pipe([get("Name")]),
  findId: () => get("VpcLinkId"),
  getByName: getByNameCore,
  ignoreErrorCodes,
  dependencies: {
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) => get("SubnetIds"),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) => get("SecurityGroupIds"),
    },
  },
  omitProperties: [
    "CreatedDate",
    "SecurityGroupIds",
    "SubnetIds",
    "VpcLinkId",
    "VpcLinkStatus",
    "VpcLinkStatusMessage",
    "VpcLinkVersion",
  ],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#getVpcLink-property
  getById: {
    method: "getVpcLink",
    pickId,
    decorate: ({ endpoint }) => pipe([assign({})]),
  },
  getList: { method: "getVpcLinks", getParam: "Items" },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#createVpcLink-property
  create: {
    method: "createVpcLink",
    isInstanceError: eq(get("VpcLinkStatus"), "FAILED"),
    getErrorMessage: get("VpcLinkStatusMessage", "FAILED"),
    isInstanceUp: eq(get("VpcLinkStatus"), "AVAILABLE"),
  },
  update: { method: "updateVpcLink" },
  destroy: { method: "deleteVpcLink", pickId },
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { subnets, securityGroups },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Name: name,
        Tags: buildTagsObject({ config, namespace, name, userTags: Tags }),
      }),
      when(
        () => subnets,
        defaultsDeep({
          SubnetIds: pipe([
            () => subnets,
            map((subnet) => getField(subnet, "SubnetId")),
          ])(),
        })
      ),
      when(
        () => securityGroups,
        defaultsDeep({
          SecurityGroupIds: pipe([
            () => securityGroups,
            map((securityGroup) => getField(securityGroup, "GroupId")),
          ])(),
        })
      ),
    ])(),
});

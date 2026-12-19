import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, keys, isDeepEqual } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { ignoreErrorCodes } from "./SecurityHubCommon.js";

const configurationDefault = {
  AutoEnable: false,
  AutoEnableStandards: "DEFAULT",
};

const pickId = pipe([() => ({})]);

const decorate = ({ endpoint }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

const cannotBeDeleted = () =>
  pipe([
    pick(keys(configurationDefault)),
    (value) => isDeepEqual(value, configurationDefault),
  ]);
const ignoreErrorMessages = ["is not an administrator for this organization"];

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html
export const SecurityHubOrganizationConfiguration = () => ({
  type: "OrganizationConfiguration",
  package: "securityhub",
  client: "SecurityHub",
  propertiesDefault: {},
  omitProperties: ["MemberAccountLimitReached"],
  cannotBeDeleted,
  managedByOther: cannotBeDeleted,
  inferName: () => pipe([() => "default"]),
  findName: () => pipe([() => "default"]),
  findId: () => pipe([() => "default"]),
  ignoreErrorCodes,
  ignoreErrorMessages,
  dependencies: {
    securityHubAccount: {
      type: "Account",
      group: "SecurityHub",
      dependencyId: ({ lives, config }) => pipe([() => "default"]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#describeOrganizationConfiguration-property
  getById: {
    method: "describeOrganizationConfiguration",
    pickId,
    decorate,
    ignoreErrorMessages,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#describeOrganizationConfiguration-property
  getList: {
    method: "describeOrganizationConfiguration",
    decorate,
  },
  create: {
    method: "updateOrganizationConfiguration",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#updateOrganizationConfiguration-property
  update: {
    method: "updateOrganizationConfiguration",
    filterParams: ({ payload, diff, live }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#updateOrganizationConfiguration-property
  destroy: {
    method: "updateOrganizationConfiguration",
    pickId: () => configurationDefault,
    isInstanceDown: () => true,
    ignoreErrorMessages,
  },
  getByName: getByNameCore,
  configDefault: ({ properties: { ...otherProps }, dependencies: {} }) =>
    pipe([() => otherProps, defaultsDeep({})])(),
});

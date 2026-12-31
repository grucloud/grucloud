import assert from "node:assert";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { defaultsDeep, get, map, pick, pipe, tap, when, omit } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";
import { Tagger, assignTags } from "./ConfigServiceCommon.js";

const buildArn = () => get("OrganizationConfigRuleArn");

const pickId = pipe(
  tap(({ OrganizationConfigRuleName }) => {
    assert(OrganizationConfigRuleName);
  }),
  pick(["OrganizationConfigRuleName"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html
export const ConfigOrganizationConfigRule = () => ({
  type: "OrganizationConfigRule",
  package: "config-service",
  client: "ConfigService",
  propertiesDefault: {},
  omitProperties: ["ExcludedAccounts"],
  inferName: () =>
    pipe(
      get("OrganizationConfigRuleName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("OrganizationConfigRuleName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("OrganizationConfigRuleName"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    accountsExcluded: {
      type: "Account",
      group: "Organisations",
      list: true,
      dependencyIds: ({ lives, config }) => pipe(get("ExcludedAccounts")),
    },
    lambdaFunction: {
      type: "Function",
      group: "Lambda",
      dependencyId: ({ lives, config }) =>
        get("OrganizationConfigRuleMetadata.LambdaFunctionArn"),
    },
  },
  ignoreErrorCodes: ["NoSuchOrganizationConfigRuleException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeOrganizationConfigRules-property
  getById: {
    method: "describeOrganizationConfigRules",
    getField: "OrganizationConfigRules",
    pickId: pipe(
      tap(({ OrganizationConfigRuleName }) => {
        assert(OrganizationConfigRuleName);
      }),
      ({ OrganizationConfigRuleName }) => ({
        OrganizationConfigRuleNames: [OrganizationConfigRuleName],
      })
    ),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeOrganizationConfigRules-property
  getList: {
    method: "describeOrganizationConfigRules",
    getParam: "OrganizationConfigRules",
    filterResource: pipe(get("OrganizationConfigRuleMetadata")),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#putOrganizationConfigRule-property
  create: {
    method: "putOrganizationConfigRule",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#updateOrganizationConfigRule-property
  update: {
    method: "putOrganizationConfigRule",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, omit(["Tags"]))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#deleteOrganizationConfigRule-property
  destroy: {
    method: "deleteOrganizationConfigRule",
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
    namespace,
    name,
    properties: { Tags, ...otherProps },
    dependencies: { accountsExcluded, lambdaFunction },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => accountsExcluded,
        defaultsDeep({
          ExcludedAccounts: pipe(
            () => accountsExcluded,
            map((account) => getField(account, "Id"))
          )(),
        })
      ),
      when(
        () => lambdaFunction,
        defaultsDeep({
          OrganizationConfigRuleMetadata: {
            LambdaFunctionArn: getField(
              lambdaFunction,
              "Configuration.FunctionArn"
            ),
          },
        })
      )
    )(),
});

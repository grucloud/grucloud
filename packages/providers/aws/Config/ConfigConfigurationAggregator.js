import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, set, pick, flatMap, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";

import { Tagger, assignTags } from "./ConfigServiceCommon.js";

const buildArn = () =>
  pipe([
    get("ConfigurationAggregatorArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ ConfigurationAggregatorName }) => {
    assert(ConfigurationAggregatorName);
  }),
  pick(["ConfigurationAggregatorName"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn({ config }), endpoint }),
  ]);

//TODO
//   const managedByOther = () =>
//   pipe([
//     or([
//       eq(get("Source.Owner"), "AWS"),
//       eq(get("CreatedBy"), "securityhub.amazonaws.com"),
//     ]),
//   ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html
export const ConfigConfigurationAggregator = () => ({
  type: "ConfigurationAggregator",
  package: "config-service",
  client: "ConfigService",
  propertiesDefault: {},
  omitProperties: [
    "ConfigurationAggregatorArn",
    "CreationTime",
    "LastUpdatedTime",
    "CreatedBy",
    "AccountAggregationSources.AccountIds",
  ],
  inferName: () =>
    pipe([
      get("ConfigurationAggregatorName"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("ConfigurationAggregatorName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("ConfigurationAggregatorArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["NoSuchConfigurationAggregatorException"],
  dependencies: {
    accounts: {
      type: "Account",
      group: "Organisations",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe([get("AccountAggregationSources"), flatMap(get("AccountIds"))]),
    },
    iamRole: {
      type: "Role",
      group: "IAM",
      dependencyId: () => pipe([get("OrganizationAggregationSource.RoleArn")]),
    },
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe([
      set(
        "OrganizationAggregationSource.RoleArn",
        pipe([
          get("OrganizationAggregationSource.RoleArn"),
          replaceAccountAndRegion({ lives, providerConfig }),
        ])
      ),
    ]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeConfigurationAggregators-property
  getById: {
    method: "describeConfigurationAggregators",
    getField: "ConfigurationAggregators",
    pickId: pipe([
      tap(({ ConfigurationAggregatorName }) => {
        assert(ConfigurationAggregatorName);
      }),
      ({ ConfigurationAggregatorName }) => ({
        ConfigurationAggregatorNames: [ConfigurationAggregatorName],
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeConfigurationAggregators-property
  getList: {
    method: "describeConfigurationAggregators",
    getParam: "ConfigurationAggregators",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#putConfigurationAggregator-property
  create: {
    method: "putConfigurationAggregator",
    pickCreated: ({ payload }) => pipe([() => payload]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#putConfigurationAggregator-property
  update: {
    method: "putConfigurationAggregator",
    filterParams: ({ payload, diff, live }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#deleteConfigurationAggregator-property
  destroy: {
    method: "deleteConfigurationAggregator",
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
    dependencies: { accounts, iamRole },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => accounts,
        defaultsDeep({
          AccountAggregationSources: {
            AccountIds: pipe([
              () => accounts,
              map((account) => getField(account, "Id")),
            ])(),
          },
        })
      ),
      when(
        () => iamRole,
        defaultsDeep({
          OrganizationAggregationSource: {
            RoleArn: getField(iamRole, "Arn"),
          },
        })
      ),
    ])(),
});

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import {
  conformancePackdependencies,
  conformanceDecorate,
  conformanceCreate,
} from "./ConfigServiceCommon.js";

const buildArn = () =>
  pipe([
    get("OrganizationConformancePackArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ OrganizationConformancePackName }) => {
    assert(OrganizationConformancePackName);
  }),
  pick(["OrganizationConformancePackName"]),
]);

const decorate = conformanceDecorate({
  describeConformancePackStatus: "describeOrganizationConformancePackStatus",
  ConformancePackStatusDetails: "OrganizationConformancePackStatuses",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html
export const ConfigOrganizationConformancePack = () => ({
  type: "OrganizationConformancePack",
  package: "config-service",
  client: "ConfigService",
  propertiesDefault: {},
  omitProperties: [
    "OrganizationConformancePackArn",
    "ExcludedAccounts",
    "LastUpdateTime",
  ],
  inferName: () =>
    pipe([
      get("OrganizationConformancePackName"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("OrganizationConformancePackName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("OrganizationConformancePackArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["NoSuchOrganizationConformancePackException"],
  dependencies: {
    accountsExcluded: {
      type: "Account",
      group: "Organisations",
      list: true,
      dependencyIds: ({ lives, config }) => pipe([get("ExcludedAccounts")]),
    },
    ...conformancePackdependencies,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeOrganizationConformancePacks-property
  getById: {
    method: "describeOrganizationConformancePacks",
    getField: "OrganizationConformancePack",
    pickId: pipe([
      tap(({ OrganizationConformancePackName }) => {
        assert(OrganizationConformancePackName);
      }),
      ({ OrganizationConformancePackName }) => ({
        OrganizationConformancePackNames: [OrganizationConformancePackName],
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeOrganizationConformancePacks-property
  getList: {
    method: "describeOrganizationConformancePacks",
    getParam: "OrganizationConformancePacks",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#putOrganizationConformancePack-property
  create: conformanceCreate({
    putConformancePack: "putOrganizationConformancePack",
  }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#updateOrganizationConformancePack-property
  update: {
    method: "putOrganizationConformancePack",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#deleteOrganizationConformancePack-property
  destroy: {
    method: "deleteOrganizationConformancePack",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { accountsExcluded },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => accountsExcluded,
        defaultsDeep({
          ExcludedAccounts: pipe([
            () => accountsExcluded,
            map((account) => getField(account, "Id")),
          ])(),
        })
      ),
    ])(),
});

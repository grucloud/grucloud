import assert from "node:assert";
import {
  applyTo,
  defaultsDeep,
  get,
  isIn,
  map,
  pick,
  pipe,
  tap,
  when,
  omit,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import {
  conformancePackdependencies,
  readConformanceStatus,
  stringifyTemplate,
  Tagger,
  assignTags,
} from "./ConfigServiceCommon.js";

const buildArn = () =>
  pipe(
    get("OrganizationConformancePackArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ OrganizationConformancePackName }) => {
    assert(OrganizationConformancePackName);
  }),
  pick(["OrganizationConformancePackName"])
);

const pickNames = ({ OrganizationConformancePackName }) => ({
  OrganizationConformancePackNames: [OrganizationConformancePackName],
});

const decorateStatus = readConformanceStatus({
  method: "describeOrganizationConformancePackStatuses",
  field: "OrganizationConformancePackStatuses",
  pickNames,
});

const isInstanceUp = pipe(
  get("Status"),
  isIn(["CREATE_SUCCESSFUL", "UPDATE_SUCCESSFUL"])
);

const readTags = ({ endpoint }) =>
  assignTags({ buildArn: buildArn(), endpoint });

const decorate = (params) => (live) =>
  pipe(params, decorateStatus, applyTo(live), readTags(params));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html
export const ConfigOrganizationConformancePack = () => ({
  type: "OrganizationConformancePack",
  package: "config-service",
  client: "ConfigService",
  propertiesDefault: {},
  omitProperties: [
    "ExcludedAccounts",
    "Status",
    "ErrorCode",
    "ErrorMessage",
    // Never given by AWS
    "TemplateBody",
    "TemplateS3Uri",
  ],
  inferName: () =>
    pipe(
      get("OrganizationConformancePackName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("OrganizationConformancePackName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("OrganizationConformancePackArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["NoSuchOrganizationConformancePackException"],
  dependencies: {
    accountsExcluded: {
      type: "Account",
      group: "Organisations",
      list: true,
      dependencyIds: ({ lives, config }) => pipe(get("ExcludedAccounts")),
    },
    ...conformancePackdependencies,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeOrganizationConformancePacks-property
  getById: {
    method: "describeOrganizationConformancePacks",
    getField: "OrganizationConformancePacks",
    pickId: pipe(
      tap(({ OrganizationConformancePackName }) => {
        assert(OrganizationConformancePackName);
      }),
      pickNames
    ),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeOrganizationConformancePacks-property
  getList: {
    method: "describeOrganizationConformancePacks",
    getParam: "OrganizationConformancePacks",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#putOrganizationConformancePack-property
  create: {
    method: "putOrganizationConformancePack",
    filterPayload: stringifyTemplate,
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp,
    isInstanceError: pipe(get("Status"), isIn(["CREATE_FAILED"])),
    getErrorMessage: get("ErrorMessage", "FAILED"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#updateOrganizationConformancePack-property
  update: {
    method: "putOrganizationConformancePack",
    filterParams: ({ payload, live }) =>
      pipe(
        payload,
        omit(["Tags"]),
        defaultsDeep(pickId(live)),
        stringifyTemplate
      ),
    isInstanceUp,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#deleteOrganizationConformancePack-property
  destroy: {
    method: "deleteOrganizationConformancePack",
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
    dependencies: { accountsExcluded },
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
      )
    )(),
});

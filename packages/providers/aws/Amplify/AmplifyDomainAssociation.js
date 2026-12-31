import assert from "node:assert";
import { defaultsDeep, eq, get, map, pick, pipe, tap } from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe(
  tap(({ appId, domainName }) => {
    assert(appId);
    assert(domainName);
  }),
  pick(["appId", "domainName"])
);

const decorate = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
      assert(live.appId);
    }),
    defaultsDeep({ appId: live.appId, appName: live.appName })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Amplify.html
export const AmplifyDomainAssociation = () => ({
  type: "DomainAssociation",
  package: "amplify",
  client: "Amplify",
  propertiesDefault: {},
  omitProperties: [
    "appId",
    "appName",
    "domainAssociationArn",
    "domainStatus",
    "updateStatus",
    "statusReason",
    "certificate",
    "certificateVerificationDNSRecord",
  ],
  inferName:
    ({ dependenciesSpec: { app } }) =>
    ({ domainName }) =>
      pipe(
        tap((params) => {
          assert(app);
          assert(domainName);
        }),
        () => `${app}::${domainName}`
      )(),
  findName:
    ({ lives, config }) =>
    ({ appName, domainName }) =>
      pipe(
        tap((params) => {
          assert(appName);
          assert(domainName);
        }),
        () => `${appName}::${domainName}`
      )(),
  findId: () =>
    pipe(
      get("domainAssociationArn"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    app: {
      type: "App",
      group: "Amplify",
      parent: true,
      dependencyId: ({ lives, config }) => pipe(get("appId")),
    },
    branches: {
      type: "Branch",
      group: "Amplify",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("subDomains"), map(pipe(get("subDomainSetting.branchName")))),
    },
  },
  ignoreErrorCodes: ["NotFoundException", "BadRequestException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Amplify.html#getDomainAssociation-property
  getById: {
    method: "getDomainAssociation",
    getField: "domainAssociation",
    pickId,
    decorate,
  },
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "App", group: "Amplify" },
        pickKey: pipe(pick(["appId"])),
        method: "listDomainAssociations",
        getParam: "domainAssociations",
        config,
        decorate: ({ parent }) =>
          pipe(defaultsDeep({ appId: parent.appId, appName: parent.name })),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Amplify.html#createDomainAssociation-property
  create: {
    method: "createDomainAssociation",
    pickCreated: ({ payload }) =>
      pipe(get("domainAssociation"), defaultsDeep({ appId: payload.appId })),
    isInstanceUp: pipe(eq(get("domainStatus"), "AVAILABLE")),
    isInstanceError: pipe(eq(get("domainStatus"), "FAILED")),
    getErrorMessage: get("statusReason", "FAILED"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Amplify.html#updateDomainAssociation-property
  update: {
    method: "updateDomainAssociation",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Amplify.html#deleteDomainAssociation-property
  destroy: {
    method: "deleteDomainAssociation",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    properties: { tags, ...otherProps },
    dependencies: { app },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(app);
      }),
      () => otherProps,
      defaultsDeep({
        appId: getField(app, "appId"),
      })
    )(),
});

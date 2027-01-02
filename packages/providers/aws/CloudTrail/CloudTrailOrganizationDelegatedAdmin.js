import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  find,
  get,
  isIn,
  map,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { createEndpoint } from "../AwsCommon.js";

const SERVICE_PRINCIPAL = "cloudtrail.amazonaws.com";

// Only the management account and the delegated administrators can list them
const CANNOT_LIST = [
  "AWSOrganizationsNotInUseException",
  "AccessDeniedException",
];

const createOrganizations = createEndpoint({
  packageName: "organizations",
  entryPoint: "Organizations",
});

// CloudTrail registers the administrators, but only Organizations lists them
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#listDelegatedAdministrators-property
const listAdmins = ({ config }) =>
  tryCatch(
    pipe(
      () => ({ ServicePrincipal: SERVICE_PRINCIPAL }),
      (params) =>
        createOrganizations(config)().listDelegatedAdministrators(params),
      get("DelegatedAdministrators"),
      map(({ Id }) => ({ adminAccountId: Id }))
    ),
    switchCase(
      pipe(get("name"), isIn(CANNOT_LIST)),
      () => [],
      (error) => Promise.reject(error)
    )
  );

const pickId = pipe(
  tap(({ adminAccountId }) => {
    assert(adminAccountId);
  }),
  ({ adminAccountId }) => ({ DelegatedAdminAccountId: adminAccountId })
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html
export const CloudTrailOrganizationDelegatedAdmin = ({ cost }) => ({
  type: "OrganizationDelegatedAdmin",
  cost: cost.free,
  package: "cloudtrail",
  client: "CloudTrail",
  propertiesDefault: {},
  omitProperties: ["adminAccountId", "MemberAccountId"],
  inferName:
    ({ dependenciesSpec: { accountAdmin } }) =>
    () =>
      pipe(
        tap((params) => {
          assert(accountAdmin);
        }),
        () => accountAdmin
      )(),
  // The name of the account, or its id when the accounts are not listed
  findName:
    ({ lives, config }) =>
    ({ adminAccountId }) =>
      pipe(
        adminAccountId,
        tap((id) => {
          assert(id);
        }),
        lives.getById({
          type: "Account",
          group: "Organisations",
          providerName: config.providerName,
        }),
        get("name", adminAccountId)
      ),
  findId: () =>
    pipe(
      get("adminAccountId"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    accountAdmin: {
      type: "Account",
      group: "Organisations",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("adminAccountId"),
          tap((id) => {
            assert(id);
          })
        ),
    },
  },
  getById:
    () =>
    ({ config }) =>
    ({ adminAccountId }) =>
      pipe(
        listAdmins({ config }),
        find(eq(get("adminAccountId"), adminAccountId))
      )(),
  getList:
    () =>
    ({ config }) =>
      listAdmins({ config })(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html#registerOrganizationDelegatedAdmin-property
  create: {
    method: "registerOrganizationDelegatedAdmin",
    pickCreated:
      ({ payload }) =>
      () => ({ adminAccountId: payload.MemberAccountId }),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html#deregisterOrganizationDelegatedAdmin-property
  destroy: {
    method: "deregisterOrganizationDelegatedAdmin",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    properties: { ...otherProps },
    dependencies: { accountAdmin },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(accountAdmin);
      }),
      () => otherProps,
      defaultsDeep({
        MemberAccountId: getField(accountAdmin, "Id"),
      })
    )(),
});

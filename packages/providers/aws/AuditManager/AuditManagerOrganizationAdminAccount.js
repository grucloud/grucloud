import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { ignoreErrorCodes } from "./AuditManagerCommon.js";

const pickId = pipe([
  tap(({ adminAccountId }) => {
    assert(adminAccountId);
  }),
  pick(["adminAccountId"]),
]);

const decorate = ({ endpoint }) =>
  pipe([
    tap(({ adminAccountId }) => {
      assert(endpoint);
      assert(adminAccountId);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html
export const AuditManagerOrganizationAdminAccount = () => ({
  type: "OrganizationAdminAccount",
  package: "auditmanager",
  client: "AuditManager",
  propertiesDefault: {},
  omitProperties: ["adminAccountId", "organizationId"],
  inferName:
    ({ dependenciesSpec: { accountAdmin } }) =>
    () =>
      pipe([
        tap((params) => {
          assert(accountAdmin);
        }),
        () => accountAdmin,
      ])(),
  findName: ({ lives, config }) =>
    pipe([
      get("adminAccountId"),
      tap((id) => {
        assert(id);
      }),
      lives.getById({
        type: "Account",
        group: "Organisations",
      }),
      get("name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("adminAccountId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  dependencies: {
    accountAdmin: {
      type: "Account",
      group: "Organisations",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe([
          get("adminAccountId"),
          tap((id) => {
            assert(id);
          }),
        ]),
    },
  },
  ignoreErrorCodes,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html#listOrganizationAdminAccounts-property
  getById: {
    method: "getOrganizationAdminAccount",
    pickId: () => ({}),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html#listOrganizationAdminAccounts-property
  getList: {
    method: "getOrganizationAdminAccount",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html#registerOrganizationAdminAccount -property
  create: {
    method: "registerOrganizationAdminAccount",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html#deregisterOrganizationAdminAccount-property
  destroy: {
    method: "deregisterOrganizationAdminAccount",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    properties: { ...otherProps },
    dependencies: { accountAdmin },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(accountAdmin);
      }),
      () => otherProps,
      defaultsDeep({
        adminAccountId: getField(accountAdmin, "Id"),
      }),
    ])(),
});

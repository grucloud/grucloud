import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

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

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html
export const CloudTrailOrganizationDelegatedAdmin = () => ({
  type: "OrganizationDelegatedAdmin",
  package: "cloudtrail",
  client: "CloudTrail",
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
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html#listOrganizationDelegatedAdmins-property
  getById: {
    //TODO

    method: "getOrganizationDelegatedAdmin",
    pickId: () => ({}),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html#listOrganizationDelegatedAdmins-property
  getList: {
    //TODO
    method: "getOrganizationDelegatedAdmin",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html#registerOrganizationDelegatedAdmin -property
  create: {
    method: "registerOrganizationDelegatedAdmin",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html#deregisterOrganizationDelegatedAdmin-property
  destroy: {
    method: "deregisterOrganizationDelegatedAdmin",
    // DelegatedAdminAccountId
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
        MemberAccountId: getField(accountAdmin, "Id"),
      }),
    ])(),
});

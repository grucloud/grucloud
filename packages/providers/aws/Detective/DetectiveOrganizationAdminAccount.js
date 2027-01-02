import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  find,
  get,
  isEmpty,
  pipe,
  tap,
  unless,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe(() => ({}));

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

const ignoreErrorMessages = [
  "The request failed because a delegated administrator account has not been enabled",
];

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Detective.html
export const DetectiveOrganizationAdminAccount = ({ cost }) => ({
  type: "OrganizationAdminAccount",
  cost: cost.free,
  package: "detective",
  client: "Detective",
  propertiesDefault: {},
  omitProperties: ["DelegationTime"],
  inferName: () => pipe(() => "default"),
  findName: () => pipe(() => "default"),
  findId: () =>
    pipe(
      get("GraphArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    account: {
      type: "Account",
      group: "Organisations",
      dependencyId: () =>
        pipe(
          get("AccountId"),
          tap((AccountId) => {
            assert(AccountId);
          })
        ),
    },
    graph: {
      type: "Graph",
      group: "Detective",
      dependencyId: () =>
        pipe(
          get("GraphArn"),
          tap((GraphArn) => {
            assert(GraphArn);
          })
        ),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Detective.html#listOrganizationAdminAccounts-property
  getById: {
    method: "listOrganizationAdminAccounts",
    pickId,
    decorate: ({ live, config, endpoint }) =>
      pipe(
        tap((params) => {
          assert(live.AccountId);
        }),
        get("Administrators"),
        find(eq(get("AccountId"), live.AccountId)),
        unless(isEmpty, decorate({ config, endpoint }))
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Detective.html#listOrganizationAdminAccounts-property
  getList: {
    method: "listOrganizationAdminAccounts",
    getParam: "Administrators",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Detective.html#enableOrganizationAdminAccount-property
  create: {
    method: "enableOrganizationAdminAccount",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Detective.html#disableOrganizationAdminAccount-property
  destroy: {
    method: "disableOrganizationAdminAccount",
    pickId,
    ignoreErrorMessages,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { account },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(account);
      }),
      () => otherProps,
      defaultsDeep({ AccountId: getField(account, "Id") })
    )(),
});

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore } from "@grucloud/core/Common.js";
import { ignoreErrorCodes } from "./SecurityHubCommon.js";

const pickId = pipe([
  tap(({ AccountId }) => {
    assert(AccountId);
  }),
  ({ AccountId }) => ({ AccountIds: [AccountId] }),
]);

const decorate = ({ endpoint }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

const ignoreErrorMessages = [
  "The request is rejected since no such resource found",
];

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html
export const SecurityHubMember = () => ({
  type: "Member",
  package: "securityhub",
  client: "SecurityHub",
  propertiesDefault: {},
  omitProperties: [
    "AccountId",
    "AdministratorId",
    "MasterId",
    "MemberStatus",
    "UpdatedAt",
  ],
  inferName:
    ({ dependenciesSpec: { account } }) =>
    () =>
      pipe([
        tap((params) => {
          assert(account);
        }),
        () => account,
      ])(),
  findName: ({ lives, config }) =>
    pipe([
      get("AccountId"),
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
      get("AccountId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  dependencies: {
    account: {
      type: "Account",
      group: "Organisations",
      parent: true,
      dependencyId: ({ lives, config }) => pipe([get("AccountId")]),
    },
  },
  ignoreErrorCodes,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#getMembers-property
  getById: {
    method: "getMembers",
    getField: "Members",
    pickId,
    decorate,
    ignoreErrorMessages,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#listMembers-property
  getList: {
    method: "listMembers",
    getParam: "Members",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#createMembers-property
  create: {
    filterPayload: (payload) => pipe([() => ({ AccountDetails: [payload] })])(),
    method: "createMembers",
    pickCreated: ({ payload }) => pipe([() => payload]),
    shouldRetryOnExceptionMessages: [
      "The request is rejected since no such resource found",
    ],
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#deleteMembers-property
  destroy: {
    method: "disassociateMembers",
    pickId,
    isInstanceDown: pipe([eq(get("MemberStatus"), "removed")]),
    ignoreErrorMessages,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { account },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(account);
      }),
      () => otherProps,
      defaultsDeep({
        AccountId: getField(account, "Id"),
      }),
    ])(),
});

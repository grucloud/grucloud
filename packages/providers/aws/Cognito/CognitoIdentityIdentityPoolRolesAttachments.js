import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, values } = rubicoX;
import { replaceWithName } from "@grucloud/core/Common.js";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe([
  tap(({ IdentityPoolId }) => {
    assert(IdentityPoolId);
  }),
  pick(["IdentityPoolId"]),
]);

const decorate = ({ endpoint }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

const cannotBeDeleted = () => () => true;

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html
export const CognitoIdentityIdentityPoolRolesAttachments = ({ compare }) => ({
  type: "IdentityPoolRolesAttachments",
  package: "cognito-identity",
  client: "CognitoIdentity",
  propertiesDefault: {},
  omitProperties: ["IdentityPoolId"],
  inferName: ({ dependenciesSpec: { identityPool } }) =>
    pipe([
      tap((params) => {
        assert(identityPool);
      }),
      () => identityPool,
    ]),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe([
        () => live,
        get("IdentityPoolId"),
        tap((id) => {
          assert(id);
        }),
        lives.getById({
          type: "IdentityPool",
          group: "Cognito",
          providerName: config.providerName,
        }),
        get("name"),
        tap((name) => {
          assert(name);
        }),
      ])(),
  findId: () =>
    pipe([
      get("IdentityPoolId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  dependencies: {
    identityPool: {
      type: "IdentityPool",
      group: "Cognito",
      parent: true,
      dependencyId: ({ lives, config }) => pipe([get("IdentityPoolId")]),
    },
    iamRoles: {
      type: "Role",
      group: "IAM",
      list: true,
      dependencyIds: ({ lives, config }) => pipe([get("Roles"), values]),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  cannotBeDeleted,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#getIdentityPoolRolesAttachments-property
  getById: {
    method: "getIdentityPoolRoles",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#listIdentityPoolRolesAttachmentss-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "IdentityPool", group: "Cognito" },
          pickKey: pipe([pick(["IdentityPoolId"])]),
          method: "getIdentityPoolRoles",
          config,
          decorate,
        }),
    ])(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#setIdentityPoolRoles-property
  create: {
    method: "setIdentityPoolRoles",
    pickCreated: ({ payload }) => pipe([() => payload]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#setIdentityPoolRoles-property
  update: {
    method: "setIdentityPoolRoles",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#deleteIdentityPoolRolesAttachments-property
  destroy: {
    method: "setIdentityPoolRoles",
    pickId,
  },
  getByName: getByNameCore,
  filterLive: ({ lives, providerConfig }) =>
    pipe([
      assign({
        Roles: pipe([
          get("Roles"),
          map(
            pipe([
              replaceWithName({
                groupType: "IAM::Role",
                path: "id",
                providerConfig,
                lives,
              }),
            ])
          ),
        ]),
      }),
    ]),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { identityPool },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(identityPool);
      }),
      () => otherProps,
      defaultsDeep({
        IdentityPoolId: getField(identityPool, "IdentityPoolId"),
      }),
    ])(),
});

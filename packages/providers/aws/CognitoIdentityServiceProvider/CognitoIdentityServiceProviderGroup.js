import assert from "node:assert";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { append, defaultsDeep, get, pick, pipe, tap, when } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";

const pickId = pipe(
  tap(({ UserPoolId, GroupName }) => {
    assert(UserPoolId);
    assert(GroupName);
  }),
  pick(["UserPoolId", "GroupName"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(params);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html
export const CognitoIdentityServiceProviderGroup = () => ({
  type: "Group",
  package: "cognito-identity-provider",
  client: "CognitoIdentityProvider",
  // Two user pools can have a group with the same name
  inferName:
    ({ dependenciesSpec: { userPool } }) =>
    ({ GroupName }) =>
      pipe(
        tap(() => {
          assert(userPool);
          assert(GroupName);
        }),
        () => `${userPool}::${GroupName}`
      )(),
  findName:
    ({ lives, config }) =>
    ({ UserPoolId, GroupName }) =>
      pipe(
        tap(() => {
          assert(UserPoolId);
          assert(GroupName);
        }),
        () => UserPoolId,
        lives.getById({
          type: "UserPool",
          group: "CognitoIdentityServiceProvider",
          providerName: config.providerName,
        }),
        get("name", UserPoolId),
        append(`::${GroupName}`)
      )(),
  // AWS gives no id to a group
  findId: () =>
    pipe(pickId, ({ UserPoolId, GroupName }) => `${UserPoolId}::${GroupName}`),
  omitProperties: ["RoleArn", "UserPoolId"],
  propertiesDefault: {},
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    iamRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => get("RoleArn"),
    },
    userPool: {
      type: "UserPool",
      group: "CognitoIdentityServiceProvider",
      parent: true,
      dependencyId: () =>
        pipe(
          get("UserPoolId"),
          tap((UserPoolId) => {
            assert(UserPoolId);
          })
        ),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#getGroup-property
  getById: {
    method: "getGroup",
    getField: "Group",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#listGroups-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "UserPool", group: "CognitoIdentityServiceProvider" },
        pickKey: ({ Id }) => ({ UserPoolId: Id }),
        method: "listGroups",
        getParam: "Groups",
        config,
        decorate: () => pipe(getById({})),
      },
      client.getListWithParent
    ),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#createGroup-property
  create: {
    method: "createGroup",
    pickCreated: ({ payload }) => pipe(get("Group")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#updateGroup-property
  update: {
    method: "updateGroup",
    filterParams: ({ payload, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#deleteGroup-property
  destroy: {
    method: "deleteGroup",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { iamRole, userPool },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        UserPoolId: getField(userPool, "Id"),
      }),
      when(() => iamRole, defaultsDeep({ RoleArn: getField(iamRole, "Arn") }))
    )(),
});

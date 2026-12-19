import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe([
  tap(({ ClientId, UserPoolId }) => {
    assert(ClientId);
    assert(UserPoolId);
  }),
  pick(["ClientId", "UserPoolId"]),
]);

const decorate = ({ endpoint }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html
export const CognitoIdentityServiceProviderUserPoolClient = () => ({
  type: "UserPoolClient",
  package: "cognito-identity-provider",
  client: "CognitoIdentityProvider",
  inferName: () => get("ClientName"),
  findName: () =>
    pipe([
      get("ClientName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("ClientId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  omitProperties: [
    "ClientId",
    "UserPoolId",
    "CreationDate",
    "LastModifiedDate",
    "AnalyticsConfiguration.ApplicationArn",
  ],
  propertiesDefault: {
    AccessTokenValidity: 60,
    AllowedOAuthFlowsUserPoolClient: false,
    EnableTokenRevocation: true,
    IdTokenValidity: 60,
    PreventUserExistenceErrors: "ENABLED",
    RefreshTokenValidity: 30,
    TokenValidityUnits: {
      AccessToken: "minutes",
      IdToken: "minutes",
      RefreshToken: "days",
    },
    EnablePropagateAdditionalUserContextData: false,
    AuthSessionValidity: 3,
  },
  dependencies: {
    pinpointApp: {
      type: "App",
      group: "Pinpoint",
      optional: true,
      pathId: "AnalyticsConfiguration.ApplicationId",
      dependencyId: () => get("AnalyticsConfiguration.ApplicationId"),
    },
    pinpointIamRole: {
      type: "Role",
      group: "IAM",
      optional: true,
      pathId: "AnalyticsConfiguration.RoleArn",
      dependencyId: () => get("AnalyticsConfiguration.RoleArn"),
    },
    userPool: {
      type: "UserPool",
      group: "CognitoIdentityServiceProvider",
      parent: true,
      dependencyId: () => get("UserPoolId"),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#getUserPoolClient-property
  getById: {
    method: "describeUserPoolClient",
    getField: "UserPoolClient",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#listUserPoolClients-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "UserPool", group: "CognitoIdentityServiceProvider" },
          pickKey: pipe([({ Id }) => ({ UserPoolId: Id })]),
          method: "listUserPoolClients",
          getParam: "UserPoolClients",
          config,
          decorate: () => pipe([getById({})]),
        }),
    ])(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#createUserPoolClient-property
  create: {
    method: "createUserPoolClient",
    pickCreated: ({ payload }) => pipe([get("UserPoolClient")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#updateUserPoolClient-property
  update: {
    method: "updateUserPoolClient",
    filterParams: ({ payload, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#deleteUserPoolClient-property
  destroy: {
    method: "deleteUserPoolClient",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { userPool, pinpointApp, pinpointIamRole },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(userPool);
      }),
      () => otherProps,
      defaultsDeep({
        UserPoolId: getField(userPool, "Id"),
      }),
      when(
        () => pinpointApp,
        defaultsDeep({
          AnalyticsConfiguration: {
            ApplicationId: getField(pinpointApp, "ApplicationId"),
          },
        })
      ),
      when(
        () => pinpointIamRole,
        defaultsDeep({
          AnalyticsConfiguration: {
            RoleArn: getField(pinpointIamRole, "Arn"),
          },
        })
      ),
    ])(),
});

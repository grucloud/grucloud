import assert from "node:assert";
import {
  assign,
  callProp,
  defaultsDeep,
  get,
  isDeepEqual,
  omit,
  pick,
  pipe,
  tap,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { compareAws } from "../AwsCommon.js";

const pickId = pipe(
  tap(({ ClientId, UserPoolId }) => {
    assert(ClientId);
    assert(UserPoolId);
  }),
  pick(["ClientId", "UserPoolId"])
);

// The client gets them when none is specified. AWS does not return them, the AWS Emulator does.
// This is not in propertiesDefault, which would add them to a shorter list.
const AUTH_FLOWS_DEFAULT = [
  "ALLOW_CUSTOM_AUTH",
  "ALLOW_REFRESH_TOKEN_AUTH",
  "ALLOW_USER_SRP_AUTH",
];

const sortAuthFlows = when(
  get("ExplicitAuthFlows"),
  assign({
    ExplicitAuthFlows: pipe(get("ExplicitAuthFlows"), callProp("toSorted")),
  })
);

const assignAuthFlowsDefault = assign({
  ExplicitAuthFlows: get("ExplicitAuthFlows", AUTH_FLOWS_DEFAULT),
});

const omitAuthFlowsDefault = when(
  pipe(get("ExplicitAuthFlows"), isDeepEqual(AUTH_FLOWS_DEFAULT)),
  omit(["ExplicitAuthFlows"])
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html
export const CognitoIdentityServiceProviderUserPoolClient = () => ({
  type: "UserPoolClient",
  package: "cognito-identity-provider",
  client: "CognitoIdentityProvider",
  inferName: () => get("ClientName"),
  findName: () =>
    pipe(
      get("ClientName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("ClientId"),
      tap((id) => {
        assert(id);
      })
    ),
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
    ClientType: "REGULAR",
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
  compare: compareAws({})({
    filterTarget: () => sortAuthFlows,
    filterLive: () => pipe(assignAuthFlowsDefault, sortAuthFlows),
  }),
  filterLive: () => pipe(sortAuthFlows, omitAuthFlowsDefault),
  dependencies: {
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
    pipe(
      {
        parent: { type: "UserPool", group: "CognitoIdentityServiceProvider" },
        pickKey: pipe(({ Id }) => ({ UserPoolId: Id })),
        method: "listUserPoolClients",
        getParam: "UserPoolClients",
        config,
        decorate: () => pipe(getById({})),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#createUserPoolClient-property
  create: {
    method: "createUserPoolClient",
    pickCreated: ({ payload }) => pipe(get("UserPoolClient")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#updateUserPoolClient-property
  update: {
    method: "updateUserPoolClient",
    filterParams: ({ payload, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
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
    pipe(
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
      )
    )(),
});

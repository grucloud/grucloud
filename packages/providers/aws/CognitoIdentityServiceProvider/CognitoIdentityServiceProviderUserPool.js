import assert from "node:assert";
import { assign, defaultsDeep, get, pipe, prepend, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger } from "./CognitoIdentityServiceProviderCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ Id }) => {
    assert(Id);
  }),
  ({ Id }) => ({ UserPoolId: Id })
);

const liveToTags = ({ UserPoolTags, ...other }) => ({
  ...other,
  Tags: UserPoolTags,
});

const tagsToPayload = ({ Tags, ...other }) => ({
  ...other,
  UserPoolTags: Tags,
});

const decorate = ({ endpoint, config }) =>
  pipe(
    assign({
      ProviderName: pipe(
        get("Id"),
        prepend(`cognito-idp.${config.region}.amazonaws.com/`)
      ),
    }),
    ({ Name, ...other }) => ({
      PoolName: Name,
      ...other,
    }),
    liveToTags
    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#describeRiskConfiguration-property
    // describeRiskConfiguration in {UserPoolId} returns RiskConfiguration
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html
export const CognitoIdentityServiceProviderUserPool = () => ({
  type: "UserPool",
  package: "cognito-identity-provider",
  client: "CognitoIdentityProvider",
  inferName: () =>
    pipe(
      get("PoolName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("PoolName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("Id"),
      tap((id) => {
        assert(id);
      })
    ),
  omitProperties: [
    "Arn",
    "ProviderName",
    "CreationDate",
    "EstimatedNumberOfUsers",
    "LastModifiedDate",
    "Id",
    "AdminCreateUserConfig.UnusedAccountValidityDays",
    "Domain",
    "CustomDomain",
    "SchemaAttributes",
    "AcrConfiguration",
    "IssuerConfiguration",
    "KeyConfiguration",
  ],
  propertiesDefault: {
    DeletionProtection: "INACTIVE",
    UserPoolTier: "ESSENTIALS",
    AccountRecoverySetting: {
      RecoveryMechanisms: [
        {
          Name: "verified_email",
          Priority: 1,
        },
        {
          Name: "verified_phone_number",
          Priority: 2,
        },
      ],
    },
    AdminCreateUserConfig: {
      AllowAdminCreateUserOnly: false,
      TemporaryPasswordValidityDays: 7,
    },
    AutoVerifiedAttributes: ["email"],
    EmailConfiguration: {
      EmailSendingAccount: "COGNITO_DEFAULT",
    },
    LambdaConfig: {},
    MfaConfiguration: "OFF",
    Policies: {
      PasswordPolicy: {
        MinimumLength: 8,
        RequireLowercase: true,
        RequireNumbers: true,
        RequireSymbols: true,
        RequireUppercase: true,
        TemporaryPasswordValidityDays: 7,
      },
      SignInPolicy: { AllowedFirstAuthFactors: ["PASSWORD"] },
    },
    UserAttributeUpdateSettings: {
      AttributesRequireVerificationBeforeUpdate: [],
    },
    UsernameConfiguration: {
      CaseSensitive: false,
    },
    VerificationMessageTemplate: {
      DefaultEmailOption: "CONFIRM_WITH_CODE",
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#describeUserPool-property
  getById: {
    method: "describeUserPool",
    getField: "UserPool",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#listUserPools-property
  getList: {
    enhanceParams: () => () => ({ MaxResults: 10 }),
    method: "listUserPools",
    getParam: "UserPools",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#createUserPool-property
  create: {
    filterPayload: pipe(tagsToPayload),
    method: "createUserPool",
    pickCreated: ({ payload }) => pipe(get("UserPool")),
    // TODO postCreate
    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#setRiskConfiguration-property
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#updateUserPool-property
  update: {
    method: "updateUserPool",
    filterParams: ({ payload, live }) =>
      pipe(() => payload, tagsToPayload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentityServiceProvider.html#deleteUserPool-property
  destroy: {
    method: "deleteUserPool",
    pickId,
  },
  getByName: getByNameCore,
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({
          config,
          namespace,
          name,
          userTags: Tags,
        }),
      })
    )(),
});

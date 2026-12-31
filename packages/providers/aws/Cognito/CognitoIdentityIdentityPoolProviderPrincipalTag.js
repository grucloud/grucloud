import assert from "node:assert";
import {
  all,
  defaultsDeep,
  eq,
  filterOut,
  find,
  flatMap,
  get,
  isEmpty,
  map,
  pick,
  pipe,
  tap,
  tryCatch,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { sortObject } from "../AwsCommon.js";

const pickId = pipe(
  tap(({ IdentityPoolId }) => {
    assert(IdentityPoolId);
  }),
  pick(["IdentityPoolId"])
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

const cannotBeDeleted = () => () => true;

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html
export const CognitoIdentityIdentityPoolProviderPrincipalTag = ({
  compare,
}) => ({
  type: "IdentityPoolProviderPrincipalTag",
  package: "cognito-identity",
  client: "CognitoIdentity",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["Roles", "RoleMappings"],
  propertiesDefault: {},
  omitProperties: ["IdentityPoolId", "IdentityProviderName"],
  // AWS and the AWS Emulator do not return the keys in the same order
  filterLive: () => sortObject,
  inferName: ({ dependenciesSpec: { identityPool } }) =>
    pipe(
      tap((params) => {
        assert(identityPool);
      }),
      () => identityPool
    ),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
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
        })
      )(),
  findId: () =>
    pipe(
      get("IdentityPoolId"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    identityPool: {
      type: "IdentityPool",
      group: "Cognito",
      parent: true,
      dependencyId: ({ lives, config }) => pipe(get("IdentityPoolId")),
    },
    cognitoUserPool: {
      type: "UserPool",
      group: "CognitoIdentityServiceProvider",
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              type: "UserPool",
              group: "CognitoIdentityServiceProvider",
              providerName: config.providerName,
            }),
            find(eq(get("live.ProviderName"), live.IdentityProviderName)),
            get("id"),
            tap((id) => {
              assert(id);
            })
          )(),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  cannotBeDeleted,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#getIdentityPoolProviderPrincipalTag-property
  getById: {
    method: "getIdentityPoolRoles",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#listIdentityPoolProviderPrincipalTags-property
  getList:
    ({ client, endpoint, getById }) =>
    ({ lives, config }) =>
      pipe(
        lives.getByType({
          type: "IdentityPool",
          group: "Cognito",
          providerName: config.providerName,
        }),
        flatMap(
          pipe(get("live"), ({ IdentityPoolId, CognitoIdentityProviders }) =>
            pipe(
              () => CognitoIdentityProviders,
              map(
                pipe(
                  all({
                    IdentityPoolId,
                    IdentityProviderName: get("ProviderName"),
                  }),
                  tryCatch(
                    endpoint().getPrincipalTagAttributeMap,
                    (error) => undefined
                  )
                )
              )
            )()
          )
        ),
        filterOut(isEmpty)
      )(),

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#createIdentityPoolProviderPrincipalTag-property
  create: {
    method: "setPrincipalTagAttributeMap",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#setIdentityPoolRoles-property
  update: {
    method: "setPrincipalTagAttributeMap",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#deleteIdentityPoolProviderPrincipalTag-property
  destroy: {
    method: "setPrincipalTagAttributeMap",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { identityPool, cognitoUserPool },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(identityPool);
        assert(cognitoUserPool);
      }),
      () => otherProps,
      defaultsDeep({
        IdentityPoolId: getField(identityPool, "IdentityPoolId"),
        IdentityProviderName: getField(cognitoUserPool, "ProviderName"),
      })
    )(),
});

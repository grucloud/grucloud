import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, assign, map, and, or, not, filter, fork } =
  rubico;
import rubicoX from "rubico/x/index.js";
const {
  defaultsDeep,
  first,
  pluck,
  callProp,
  when,
  isEmpty,
  unless,
  identity,
} = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTagsObject } from "@grucloud/core/Common.js";
import { replaceWithName } from "@grucloud/core/Common.js";

import { Tagger } from "./CognitoIdentityCommon.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";

const buildArn = () =>
  pipe([
    get("Arn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ IdentityPoolId }) => {
    assert(IdentityPoolId);
  }),
  pick(["IdentityPoolId"]),
]);

const assignArn = ({ config }) =>
  pipe([
    assign({
      Arn: pipe([
        ({ IdentityPoolId }) =>
          `arn:${config.partition}:cognito-identity:${
            config.region
          }:${config.accountId()}:identitypool/${IdentityPoolId}`,
      ]),
    }),
  ]);

const liveToTags = ({ IdentityPoolTags, ...other }) => ({
  ...other,
  Tags: IdentityPoolTags,
});

const tagsToPayload = ({ Tags, ...other }) => ({
  ...other,
  IdentityPoolTags: Tags,
});

const decorate = ({ endpoint, config }) =>
  pipe([liveToTags, assignArn({ config })]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html
export const CognitoIdentityIdentityPool = ({ compare }) => ({
  type: "IdentityPool",
  package: "cognito-identity",
  client: "CognitoIdentity",
  propertiesDefault: {},
  omitProperties: [
    "IdentityPoolId",
    "Arn",
    "CreationDate",
    "IdentityPoolArn",
    "LastModifiedDate",
  ],
  inferName: () =>
    pipe([
      get("IdentityPoolName"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("IdentityPoolName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("IdentityPoolId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  dependencies: {
    cognitoIdentityProviders: {
      type: "UserPoolClient",
      group: "CognitoIdentityServiceProvider",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe([get("CognitoIdentityProviders"), pluck("ClientId")]),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#describeIdentityPool-property
  getById: {
    method: "describeIdentityPool",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#listIdentityPools-property
  getList: {
    enhanceParams: () => () => ({ MaxResults: 60 }),
    method: "listIdentityPools",
    getParam: "IdentityPools",
    decorate: ({ getById }) => pipe([getById]),
  },
  create: {
    filterPayload: tagsToPayload,
    method: "createIdentityPool",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#updateIdentityPool-property
  update: {
    method: "updateIdentityPool",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, tagsToPayload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html#deleteIdentityPool-property
  destroy: {
    method: "deleteIdentityPool",
    pickId,
  },
  getByName: getByNameCore,
  filterLive: ({ lives, providerConfig }) =>
    pipe([
      assign({
        IdentityPoolName: pipe([
          get("IdentityPoolName"),
          replaceAccountAndRegion({ lives, providerConfig }),
        ]),
      }),
      when(
        get("CognitoIdentityProviders"),
        assign({
          CognitoIdentityProviders: pipe([
            get("CognitoIdentityProviders"),
            map(
              assign({
                ClientId: pipe([
                  get("ClientId"),
                  replaceWithName({
                    groupType: "CognitoIdentityServiceProvider::UserPoolClient",
                    path: "id",
                    providerConfig,
                    lives,
                  }),
                ]),
                ProviderName: pipe([
                  get("ProviderName"),
                  replaceWithName({
                    groupType: "CognitoIdentityServiceProvider::UserPool",
                    path: "live.ProviderName",
                    pathLive: "live.ProviderName",
                    providerConfig,
                    lives,
                  }),
                ]),
              })
            ),
          ]),
        })
      ),
    ]),
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({
          name,
          config,
          namespace,
          userTags: Tags,
        }),
      }),
    ])(),
});

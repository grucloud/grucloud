import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, eq, pick, omit } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity, when } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags, compare } from "./ElastiCacheCommon.js";

const pickId = pipe([pick(["UserId"])]);
const buildArn = () => pipe([get("ARN")]);

const managedByOther = () => pipe([eq(get("UserName"), "default")]);

const decorate = ({ endpoint }) =>
  pipe([
    ({ Authentication, ...other }) => ({
      ...other,
      AuthenticationMode: Authentication,
    }),
    assignTags({ endpoint, buildArn: buildArn() }),
  ]);

export const ElastiCacheUser = () => ({
  type: "User",
  package: "elasticache",
  client: "ElastiCache",
  inferName: () => get("UserName"),
  findName: () => pipe([get("UserName")]),
  findId: () => pipe([get("UserId")]),
  managedByOther,
  cannotBeDeleted: managedByOther,
  ignoreErrorCodes: ["UserNotFound", "UserNotFoundFault"],
  omitProperties: [
    "ARN",
    "Status",
    "UserGroupIds",
    "AuthenticationMode.PasswordCount",
    "MinimumEngineVersion",
  ],
  environmentVariables: [
    {
      path: "Passwords",
      suffix: "ELASTICACHE_USER_PASSWORDS",
      array: true,
      rejectEnvironmentVariable: () =>
        pipe([eq(get("AuthenticationMode.Type"), "iam")]),
    },
  ],
  compare: compare({
    filterTarget: () => pipe([omit(["Passwords"])]),
  }),
  filterLiveExtra: () =>
    pipe([
      when(
        eq(get("Authentication.Type"), "no-password"),
        omit(["Authentication"])
      ),
    ]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#describeUsers-property
  getById: {
    method: "describeUsers",
    getField: "Users",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#describeUsers-property
  getList: {
    method: "describeUsers",
    getParam: "Users",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#createUser-property
  create: {
    method: "createUser",
    pickCreated: ({ payload }) => pipe([identity]),
    isInstanceUp: pipe([eq(get("Status"), "active")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#updateUser-property
  update: {
    method: "modifyUser",
    //TODO
    filterParams: ({ payload }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#deleteUser-property
  destroy: {
    method: "deleteUser",
    pickId,
  },
  getByName: getByNameCore,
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
        Tags: buildTags({
          name,
          config,
          namespace,
          UserTags: Tags,
        }),
      }),
    ])(),
});

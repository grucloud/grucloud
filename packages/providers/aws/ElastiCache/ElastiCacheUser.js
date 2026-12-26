import assert from "node:assert";
import {
  and,
  defaultsDeep,
  eq,
  get,
  identity,
  omit,
  pick,
  pipe,
  tap,
  when,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags, compare } from "./ElastiCacheCommon.js";

const pickId = pipe(pick(["UserId"]));
const buildArn = () => pipe(get("ARN"));

const managedByOther = () => pipe(eq(get("UserName"), "default"));

const decorate = ({ endpoint }) =>
  pipe(
    ({ Authentication, ...other }) => ({
      ...other,
      AuthenticationMode: Authentication,
    }),
    assignTags({ endpoint, buildArn: buildArn() })
  );

// { AuthenticationMode: { Type }, Passwords } => { AuthenticationMode: { Type, Passwords } }
// The AWS Emulator refuses the passwords next to an authentication mode, AWS documents both forms.
const nestPasswords = when(
  and(get("AuthenticationMode"), get("Passwords")),
  ({ AuthenticationMode, Passwords, ...other }) => ({
    ...other,
    AuthenticationMode: { ...AuthenticationMode, Passwords },
  })
);

export const ElastiCacheUser = () => ({
  type: "User",
  package: "elasticache",
  client: "ElastiCache",
  inferName: () => get("UserName"),
  findName: () => pipe(get("UserName")),
  findId: () => pipe(get("UserId")),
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
        pipe(eq(get("AuthenticationMode.Type"), "iam")),
    },
  ],
  compare: compare({
    filterTarget: () => pipe(omit(["Passwords"])),
  }),
  filterLiveExtra: () =>
    pipe(
      when(
        eq(get("Authentication.Type"), "no-password"),
        omit(["Authentication"])
      )
    ),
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
    filterPayload: nestPasswords,
    pickCreated: ({ payload }) => pipe(identity),
    isInstanceUp: pipe(eq(get("Status"), "active")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#updateUser-property
  update: {
    method: "modifyUser",
    //TODO
    filterParams: pipe(get("payload"), nestPasswords),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#deleteUser-property
  destroy: {
    method: "deleteUser",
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
        Tags: buildTags({
          name,
          config,
          namespace,
          UserTags: Tags,
        }),
      })
    )(),
});

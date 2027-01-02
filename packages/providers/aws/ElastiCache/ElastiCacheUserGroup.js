import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  identity,
  map,
  pick,
  pipe,
  tap,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags } from "../AwsCommon.js";

import {
  Tagger,
  tagResource,
  untagResource,
  assignTags,
  isCreatedByAws,
} from "./ElastiCacheCommon.js";

const pickId = pipe(pick(["UserGroupId"]));
const buildArn = () => pipe(get("ARN"));

const managedByOther = () => pipe(get("UserGroupId", ""), isCreatedByAws);

const decorate = ({ endpoint }) =>
  pipe(assignTags({ endpoint, buildArn: buildArn() }));

export const ElastiCacheUserGroup = ({ cost }) => ({
  type: "UserGroup",
  cost: cost.free,
  package: "elasticache",
  client: "ElastiCache",
  omitProperties: ["PendingChanges"],
  ignoreErrorCodes: ["UserGroupNotFound", "UserGroupNotFoundFault"],
  inferName: () => get("UserGroupId"),
  findName: () => pipe(get("UserGroupId")),
  findId: () => pipe(get("UserGroupId")),
  managedByOther,
  cannotBeDeleted: managedByOther,
  dependencies: {
    users: {
      type: "User",
      group: "ElastiCache",
      list: true,
      excludeDefaultDependencies: true,
      dependencyIds: () => pipe(get(["UserIds"])),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#describeUserGroups-property
  getById: {
    method: "describeUserGroups",
    getField: "UserGroups",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#describeUserGroups-property
  getList: {
    method: "describeUserGroups",
    getParam: "UserGroups",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#createUserGroup-property
  create: {
    method: "createUserGroup",
    pickCreated: ({ payload }) => pipe(identity),
    isInstanceUp: pipe(eq(get("Status"), "active")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#modifyUserGroup-property
  update: {
    method: "modifyUserGroup",
    // TODO update UserIdsToAdd and UserIdsToRemove
    filterParams: ({ payload, diff }) => pipe(() => payload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#deleteUserGroup-property
  destroy: {
    method: "deleteUserGroup",
    pickId,
    // TODO retry on InvalidUserGroupStateFault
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

import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  filter,
  get,
  identity,
  map,
  pick,
  pipe,
  pluck,
  tap,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger } from "./CodeStarNotificationsCommon.js";

const pickId = pipe(
  tap(({ Arn }) => {
    assert(Arn);
  }),
  pick(["Arn"])
);

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeStarNotifications.html
export const CodeStarNotificationsNotificationRule = ({}) => ({
  type: "NotificationRule",
  package: "codestar-notifications",
  client: "CodestarNotifications",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["EventTypes"],
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findId: () => pipe(get("Arn")),
  getByName: getByNameCore,
  ignoreErrorCodes: ["ResourceNotFoundException"],
  omitProperties: ["Id", "Targets[].TargetStatus"],
  dependencies: {
    codeCommitRepository: {
      type: "Repository",
      group: "CodeCommmit",
      dependencyId: ({ lives, config }) => pipe(get("Resource")),
    },
    snsTopicTargets: {
      type: "Topic",
      group: "Target",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("Targets"),
          filter(eq(get("TargetType"), "SNS")),
          pluck("TargetAddress")
        ),
    },
  },
  propertiesDefault: { Status: "ENABLED" },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeStarNotifications.html#describeNotificationRule-property
  getById: {
    method: "describeNotificationRule",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeStarNotifications.html#listNotificationRules-property
  getList: {
    method: "listNotificationRules",
    getParam: "NotificationRules",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeStarNotifications.html#createNotificationRule-property
  create: {
    method: "createNotificationRule",
    pickCreated: ({ payload }) => identity,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeStarNotifications.html#deleteNotificationRule-property
  destroy: { method: "deleteNotificationRule", pickId },
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({
          name,
          config,
          namespace,
          userTags: tags,
        }),
      })
    )(),
});

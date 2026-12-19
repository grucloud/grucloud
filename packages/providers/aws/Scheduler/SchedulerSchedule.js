import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, set, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags, replaceAccountAndRegion } from "../AwsCommon.js";

import { Tagger, assignClientToken } from "./SchedulerCommon.js";

const buildArn = () =>
  pipe([
    get("Arn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ Name, GroupName }) => {
    assert(Name);
    //assert(GroupName);
  }),
  pick(["Name", "GroupName"]),
]);

const filterPayload = set(
  "Target.Input",
  pipe([get("Target.Input"), JSON.stringify])
);

const decorate = ({ endpoint }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    when(
      get("Target.Input"),
      set("Target.Input", pipe([get("Target.Input"), JSON.parse]))
    ),
    // 13:21:58.620 error: AwsClient    getById Schedule name: ValidationException, message: 1 validation error detected: Value 'arn:aws:scheduler:us-east-1:840541460064:schedule/default/scheduleLambda' at 'resourceArn' failed to satisfy constraint: Member must satisfy regular expression pattern: arn:aws(-[a-z]+)?:scheduler:[a-z0-9\-]+:\d{12}:schedule-group\/[0-9a-zA-Z-_.]+, error: ValidationException: 1 validation error detected: Value 'arn:aws:scheduler:us-east-1:840541460064:schedule/default/scheduleLambda' at 'resourceArn' failed to satisfy constraint: Member must satisfy regular expression pattern: arn:aws(-[a-z]+)?:scheduler:[a-z0-9\-]+:\d{12}:schedule-group\/[0-9a-zA-Z-_.]+
    // assign({
    //   Tags: pipe([
    //     buildArn(),
    //     (ResourceArn) => ({
    //       ResourceArn,
    //     }),
    //     tap((params) => {
    //       assert(true);
    //     }),
    //     endpoint().listTagsForResource,
    //     tap((params) => {
    //       assert(true);
    //     }),
    //     get("Tags"),
    //   ]),
    // }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Scheduler.html
export const SchedulerSchedule = ({ compare }) => ({
  type: "Schedule",
  package: "scheduler",
  client: "Scheduler",
  ignoreErrorCodes: ["ResourceNotFoundException"],
  propertiesDefault: { State: "ENABLED" },
  omitProperties: [
    "Arn",
    "CreationDate",
    "KmsKeyArn",
    "LastModificationDate",
    "Target.DeadLetterConfig",
    "Target.RoleArn",
  ],
  inferName: () => get("Name"),
  // compare: compare({
  //   filterTarget: () => pipe([omit(["compare"])]),
  // }),
  filterLive: ({ lives, providerConfig }) =>
    pipe([
      assign({
        Target: pipe([
          get("Target"),
          assign({
            Arn: pipe([
              get("Arn"),
              replaceAccountAndRegion({
                providerConfig,
                lives,
              }),
            ]),
          }),
        ]),
      }),
    ]),
  dependencies: {
    iamRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => pipe([get("Target.RoleArn")]),
    },
    kmsKey: {
      type: "Key",
      group: "KMS",
      dependencyId: ({ lives, config }) => get("KmsKeyArn"),
    },
    scheduleGroup: {
      type: "ScheduleGroup",
      group: "Scheduler",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("GroupName"),
    },
    sqsQueueDeadLetter: {
      type: "Queue",
      group: "SQS",
      dependencyId: ({ lives, config }) => get("Target.DeadLetterConfig.Arn"),
    },
    codeBuildProjet: {
      type: "Project",
      group: "CodeBuild",
      dependencyId: ({ lives, config }) => get("Target.Arn"),
    },
    codePipeline: {
      type: "Pipeline",
      group: "CodePipeline",
      dependencyId: ({ lives, config }) => get("Target.Arn"),
    },
    ecsTask: {
      type: "Task",
      group: "ECS",
      dependencyId: ({ lives, config }) => get("Target.Arn"),
    },
    eventBus: {
      type: "EventBus",
      group: "CloudWatchEvents",
      dependencyId: ({ lives, config }) => get("Target.Arn"),
    },
    kinesisStream: {
      type: "Stream",
      group: "Kinesis",
      dependencyId: ({ lives, config }) => get("Target.Arn"),
    },
    lambdaFunction: {
      type: "Function",
      group: "Lambda",
      dependencyId: ({ lives, config }) => get("Target.Arn"),
    },
    sfnStateMachine: {
      type: "StateMachine",
      group: "StepFunctions",
      dependencyId: ({ lives, config }) => get("Target.Arn"),
    },
    sqsQueue: {
      type: "Queue",
      group: "SQS",
      dependencyId: ({ lives, config }) => get("Target.Arn"),
    },
    snsTopic: {
      type: "Topic",
      group: "SNS",
      dependencyId: ({ lives, config }) => get("Target.Arn"),
    },
  },
  findName: () =>
    pipe([
      get("Name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("Name"),
      tap((id) => {
        assert(id);
      }),
    ]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Scheduler.html#getSchedule-property
  getById: {
    method: "getSchedule",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Scheduler.html#listSchedules-property
  getList: {
    method: "listSchedules",
    getParam: "Schedules",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Scheduler.html#createSchedule-property
  create: {
    filterPayload,
    method: "createSchedule",
    pickCreated: ({ payload }) => pipe([() => payload]),
    shouldRetryOnExceptionMessages: [
      "The execution role you provide must allow AWS EventBridge Scheduler to assume the role.",
    ],
    //
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Scheduler.html#updateSchedule-property
  update: {
    method: "updateSchedule",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, filterPayload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Scheduler.html#deleteSchedule-property
  destroy: {
    method: "deleteSchedule",
    pickId: pipe([pickId, assignClientToken]),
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
    dependencies: { iamRole, kmsKey, sqsQueue, sqsQueueDeadLetter },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        // TODO tagging is not working
        //Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => iamRole,
        defaultsDeep({
          Target: {
            RoleArn: getField(iamRole, "Arn"),
          },
        })
      ),
      when(
        () => kmsKey,
        defaultsDeep({
          KmsKeyArn: getField(kmsKey, "Arn"),
        })
      ),
      when(
        () => sqsQueue,
        defaultsDeep({
          Target: {
            Arn: getField(sqsQueue, "Attributes.QueueArn"),
          },
        })
      ),
      when(
        () => sqsQueueDeadLetter,
        defaultsDeep({
          Target: {
            DeadLetterConfig: {
              Arn: getField(sqsQueueDeadLetter, "Attributes.QueueArn"),
            },
          },
        })
      ),
    ])(),
});

import assert from "node:assert";
import {
  and,
  assign,
  callProp,
  defaultsDeep,
  eq,
  find,
  get,
  isIn,
  isString,
  map,
  or,
  pick,
  pipe,
  pluck,
  switchCase,
  tap,
  uniq,
  when,
} from "riocuru";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTags, replaceEnv, sortObject } from "../AwsCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { deepMap } from "@grucloud/core/utils/deepMap.js";

import { flattenObject } from "@grucloud/core/Common.js";

import { replaceWithName } from "@grucloud/core/Common.js";
import { toQueuePath } from "../SQS/SQSCommon.js";
import { Tagger, assignTags } from "./StepFunctionsCommon.js";

const pickId = pick(["stateMachineArn"]);

const buildArn = () =>
  pipe(
    get("stateMachineArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    assign({
      definition: pipe(get("definition"), JSON.parse),
    }),
    assignTags({ buildArn: buildArn(config), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StepFunctions.html
export const StepFunctionsStateMachine = () => ({
  type: "StateMachine",
  package: "sfn",
  client: "SFN",
  ignoreErrorCodes: ["StateMachineDoesNotExist"],
  inferName: () => get("name"),
  findName: () => get("name"),
  findId: () => get("stateMachineArn"),
  omitProperties: [
    "roleArn",
    "creationDate",
    "stateMachineArn",
    "status",
    "loggingConfiguration.__type",
    "tracingConfiguration.__type",
  ],
  propertiesDefault: {
    type: "STANDARD",
    loggingConfiguration: { includeExecutionData: false, level: "OFF" },
    tracingConfiguration: {
      enabled: false,
    },
  },
  dependencies: {
    role: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => get("roleArn"),
    },
    apiGatewayRestApis: {
      type: "RestApi",
      group: "APIGateway",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("definition.States"),
          flattenObject({ filterKey: eq("ApiEndpoint") }),
          map((ApiEndpoint) =>
            pipe(
              lives.getByType({
                type: "RestApi",
                group: "APIGateway",
                providerName: config.providerName,
              }),
              find(pipe(get("live.endpoint"), isIn(ApiEndpoint))),
              get("id")
            )()
          ),
          uniq
        ),
    },
    apiGatewayV2Apis: {
      type: "Api",
      group: "ApiGatewayV2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("definition.States"),
          flattenObject({ filterKey: eq("ApiEndpoint") }),
          map((ApiEndpoint) =>
            pipe(
              lives.getByType({
                type: "Api",
                group: "ApiGatewayV2",
                providerName: config.providerName,
              }),
              find(pipe(get("live.ApiId"), isIn(ApiEndpoint))),
              get("id")
            )()
          ),
          //TODO move uniq to flattenObject
          uniq
        ),
    },
    glueJob: {
      type: "Job",
      group: "Glue",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("definition.States"),
          flattenObject({ filterKey: eq("JobName") }),
          map(
            pipe(
              lives.getById({
                type: "Job",
                group: "Glue",
                providerName: config.providerName,
              }),
              get("id")
            )
          ),
          //TODO move uniq to flattenObject
          uniq
        ),
    },
    logGroups: {
      type: "LogGroup",
      group: "CloudWatchLogs",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("loggingConfiguration.destinations"),
          pluck("cloudWatchLogsLogGroup"),
          pluck("logGroupArn"),
          map((logGroupArn) =>
            pipe(
              lives.getByType({
                type: "LogGroup",
                group: "CloudWatchLogs",
                providerName: config.providerName,
              }),
              find(({ id }) => logGroupArn.includes(id)),
              get("id")
            )()
          )
        ),
    },
    lambdaFunctions: {
      type: "Function",
      group: "Lambda",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("definition.States"),
          flattenObject({ filterKey: eq("FunctionName") }),
          map(
            pipe(
              lives.getById({
                type: "Function",
                group: "Lambda",
                providerName: config.providerName,
              }),
              get("id")
            )
          ),
          //TODO move uniq to flattenObject
          uniq
        ),
    },
    //TODO
    // snsTopics: {
    //   type: "Topic",
    //   group: "SNS",
    //   list: true,
    //   dependencyId: ({ lives, config }) => get("WebACLArn"),
    // },
    sqsQueues: {
      type: "Queue",
      group: "SQS",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("definition.States"),
          flattenObject({ filterKey: eq("QueueUrl") }),
          map((QueueUrl) =>
            pipe(
              lives.getByType({
                type: "Queue",
                group: "SQS",
                providerName: config.providerName,
              }),
              find(
                eq(
                  pipe(get("live.QueueUrl"), toQueuePath),
                  toQueuePath(QueueUrl)
                )
              ),
              get("id")
            )()
          ),
          //TODO move uniq to flattenObject
          uniq
        ),
    },
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        definition: pipe(
          get("definition"),
          deepMap(([key, value]) =>
            pipe(
              () => value,
              switchCase(
                and(
                  isString,
                  or(
                    callProp("startsWith", "https://"),
                    callProp("startsWith", "arn:"),
                    callProp("endsWith", ".amazonaws.com")
                  )
                ),
                pipe(
                  replaceEnv({
                    providerConfig,
                    lives,
                    dependenciesOveride: {
                      apiGatewayRestApis: {
                        pathLive: "live.endpoint",
                        type: "RestApi",
                        group: "APIGateway",
                      },
                    },
                  }),
                  (newValue) => [key, newValue]
                ),
                () => [key, value]
              )
            )()
          )
        ),
      }),
      assign({
        loggingConfiguration: pipe(
          get("loggingConfiguration"),
          when(
            get("destinations"),
            pipe(
              assign({
                destinations: pipe(
                  get("destinations"),
                  map(
                    assign({
                      cloudWatchLogsLogGroup: pipe(
                        get("cloudWatchLogsLogGroup"),
                        assign({
                          logGroupArn: pipe(
                            get("logGroupArn"),
                            replaceWithName({
                              groupType: "CloudWatchLogs::LogGroup",
                              path: "id",
                              providerConfig,
                              lives,
                              withSuffix: true,
                            })
                          ),
                        })
                      ),
                    })
                  )
                ),
              }),
              // AWS and the AWS Emulator do not return the keys in the same order
              sortObject
            )
          )
        ),
      })
    ),
  getById: {
    method: "describeStateMachine",
    pickId,
    decorate,
  },
  getList: {
    method: "listStateMachines",
    getParam: "stateMachines",
    decorate: get("getById"),
    noSortKey: true,
  },
  create: {
    method: "createStateMachine",
    filterPayload: pipe(
      assign({
        definition: pipe(get("definition"), JSON.stringify),
      })
    ),
    shouldRetryOnExceptionCodes: ["AccessDeniedException"],
  },
  update: { method: "updateStateMachine" },
  destroy: { method: "deleteStateMachine", pickId },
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
    properties: { tags, ...otherProps },
    dependencies: { role },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(role);
      }),
      () => otherProps,
      defaultsDeep({
        name,
        tags: buildTags({
          name,
          config,
          namespace,
          UserTags: tags,
          key: "key",
          value: "value",
        }),
        roleArn: getField(role, "Arn"),
      })
    )(),
});

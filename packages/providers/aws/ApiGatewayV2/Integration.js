import assert from "node:assert";
import {
  all,
  and,
  append,
  assign,
  defaultsDeep,
  eq,
  find,
  get,
  isIn,
  last,
  map,
  omit,
  pick,
  pipe,
  switchCase,
  tap,
  tryCatch,
  when,
  replace,
  split,
} from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "IntegrationV2",
});
import { throwIfNotAwsError, replaceAccountAndRegion } from "../AwsCommon.js";
import { tos } from "@grucloud/core/tos.js";
import { createEndpoint } from "../AwsCommon.js";
import { omitIfEmpty } from "@grucloud/core/Common.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { toQueuePath } from "../SQS/SQSCommon.js";
import {
  dependencyIdApi,
  ignoreErrorCodes,
  managedByOther,
} from "./ApiGatewayV2Common.js";

const pickId = pick(["ApiId", "IntegrationId"]);

const integrationUriToName = pipe(
  split(":"),
  last,
  replace("/invocations", "")
);

const uriToName = pipe(split("/"), last);

const listenerUriToName =
  ({ lives, config }) =>
  (live) =>
    pipe(
      tap((params) => {
        assert(config);
      }),
      () => live,
      get("IntegrationUri"),
      lives.getById({
        type: "Listener",
        group: "ElasticLoadBalancingV2",
        providerName: config.providerName,
      }),
      get("name", live.IntegrationUri),
      tap((name) => {
        assert(name);
      })
    )();

const omitDefaultIntegrationResponseSelectionExpression = when(
  eq(
    get("IntegrationResponseSelectionExpression"),
    "${integration.response.statuscode}"
  ),
  omit(["IntegrationResponseSelectionExpression"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    omitIfEmpty(["RequestTemplates"]),
    omitDefaultIntegrationResponseSelectionExpression
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#removePermission-property
const lambdaRemovePermission = ({ endpoint, config }) =>
  pipe(
    tap.if(
      and(
        eq(get("IntegrationType"), "AWS_PROXY"),
        get("IntegrationUri"),
        get("IntegrationId")
      ),
      pipe(
        assign({
          FunctionName: pipe(
            get("IntegrationUri"),
            replace(`arn:${config.partition}:apigateway:${config.region}:lambda:path/2015-03-31/functions/`,
              ""
            ),
            replace(`/invocations`, "")
          ),
          StatementId: get("IntegrationId"),
        }),
        tryCatch(
          createEndpoint({ packageName: "lambda", entryPoint: "Lambda" })(
            config
          )().removePermission,
          (error) =>
            pipe(
              tap(() => {
                logger.info(`lambdaRemovePermission ${tos(error)}`);
              }),
              () => error,
              throwIfNotAwsError("ResourceNotFoundException")
            )()
        )
      )
    )
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html
export const ApiGatewayV2Integration = ({}) => ({
  type: "Integration",
  package: "apigatewayv2",
  client: "ApiGatewayV2",
  inferName:
    ({
      dependenciesSpec: {
        api,
        lambdaFunction,
        listener,
        eventBus,
        sqsQueue,
        stepFunctionsStateMachine,
      },
    }) =>
    ({ IntegrationSubtype, IntegrationType, IntegrationUri = "" }) =>
      pipe(
        //TODO other target
        tap(() => {
          assert(api);
        }),
        () => `integration::${api}`,
        switchCase(
          // Event Bus
          () => eventBus,
          append(`::${eventBus}`),
          () => lambdaFunction,
          append(`::${lambdaFunction}`),
          () => sqsQueue,
          append(`::${sqsQueue}`),
          // StateMachine
          () => stepFunctionsStateMachine,
          append(`::${stepFunctionsStateMachine}`),
          // ELB
          () => listener,
          append(`::${listener}`),
          // eventBusDefault
          eq(IntegrationSubtype, "EventBridge-PutEvents")(),
          append(`::eventBusDefault`),
          eq(IntegrationType, "AWS")(),
          pipe(append(`::${IntegrationUri}`)),
          append(`::NO-INTEGRATION`)
        ),
        tap((name) => {
          assert(name);
        })
      )(),
  findName: ({ lives, config }) =>
    pipe(
      tap((params) => {
        assert(params);
      }),
      all({
        apiName: pipe(({ ApiName }) => `integration::${ApiName}`),
        integration: switchCase(
          // SQS Queue
          eq(get("IntegrationSubtype"), "SQS-SendMessage"),
          pipe(get("RequestParameters.QueueUrl", "queue"), uriToName),
          // StateMachine
          eq(get("IntegrationSubtype"), "StepFunctions-StartSyncExecution"),
          pipe(
            get("RequestParameters.StateMachineArn", "sfn"),
            split(":"),
            last
          ),
          // Eventbridge
          eq(get("IntegrationSubtype"), "EventBridge-PutEvents"),
          pipe(
            get("RequestParameters.EventBusName", "eventBusDefault"),
            uriToName
          ),
          get("IntegrationUri"),
          pipe(
            switchCase(
              eq(get("ConnectionType"), "VPC_LINK"),
              pipe(listenerUriToName({ lives, config })),
              // AWS Services: dynamodb etc ...
              eq(get("IntegrationType"), "AWS"),
              pipe(get("IntegrationUri")),
              //Default
              pipe(get("IntegrationUri"), integrationUriToName)
            )
          ),
          "NO-INTEGRATION"
        ),
      }),
      ({ apiName, integration }) => `${apiName}::${integration}`,
      tap((params) => {
        assert(params);
      })
    ),
  findId: () =>
    pipe(
      get("IntegrationId"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes,
  propertiesDefault: { TimeoutInMillis: 30e3, Description: "" },
  omitProperties: [
    "ApiGatewayManaged",
    "RouteId",
    "ConnectionId",
    "IntegrationId",
    "ApiName",
    "RequestParameters.EventBusName",
    "CredentialsArn",
    "ApiId",
  ],
  managedByOther,
  cannotBeDeleted: managedByOther,
  dependencies: {
    api: {
      type: "Api",
      group: "ApiGatewayV2",
      parent: true,
      dependencyId: dependencyIdApi,
    },
    role: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => get("CredentialsArn"),
    },
    eventBus: {
      type: "EventBus",
      group: "CloudWatchEvents",
      dependencyId: ({ lives, config }) =>
        get("RequestParameters.EventBusName"),
    },
    dynamoDbTable: {
      type: "Table",
      group: "DynamoDB",
      dependencyId: ({ lives, config }) =>
        pipe(
          tap((id) => {
            assert(id);
          }),
          get("RequestParameters.EventBusName")
        ),
    },
    lambdaFunction: {
      type: "Function",
      group: "Lambda",
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              type: "Function",
              group: "Lambda",
              providerName: config.providerName,
            }),
            find(pipe(get("id"), isIn(live.IntegrationUri)))
          )(),
    },
    listener: {
      type: "Listener",
      group: "ElasticLoadBalancingV2",
      parent: true,
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              type: "Listener",
              group: "ElasticLoadBalancingV2",
              providerName: config.providerName,
            }),
            find(eq(get("id"), live.IntegrationUri))
          )(),
    }, //Integration name depends on listener name
    sqsQueue: {
      type: "Queue",
      group: "SQS",
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              type: "Queue",
              group: "SQS",
              providerName: config.providerName,
            }),
            find(
              eq(
                pipe(get("live.QueueUrl"), toQueuePath),
                pipe(live, get("RequestParameters.QueueUrl", ""), toQueuePath)
              )
            )
          )(),
    },
    stepFunctionsStateMachine: {
      type: "StateMachine",
      group: "StepFunctions",
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              type: "StateMachine",
              group: "StepFunctions",
              providerName: config.providerName,
            }),
            find(
              pipe(
                eq(
                  get("live.stateMachineArn"),
                  pipe(live, get("RequestParameters.StateMachineArn"))
                )
              )
            )
          )(),
    },
    vpcLink: {
      type: "VpcLink",
      group: "ApiGatewayV2",
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              type: "VpcLink",
              group: "ApiGatewayV2",
              providerName: config.providerName,
            }),
            find(eq(get("id"), live.ConnectionId))
          )(),
    },
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      switchCase(
        eq(get("IntegrationType"), "AWS"),
        assign({
          IntegrationUri: pipe(
            get("IntegrationUri"),
            replaceAccountAndRegion({ lives, providerConfig })
          ),
        }),
        omit(["IntegrationUri"])
      ),
      //RequestTemplates
      when(
        get("RequestTemplates"),
        assign({
          RequestTemplates: pipe(
            get("RequestTemplates"),
            map(replaceAccountAndRegion({ lives, providerConfig }))
          ),
        })
      ),
      when(
        get("RequestParameters"),
        assign({
          RequestParameters: pipe(
            get("RequestParameters"),
            map(replaceAccountAndRegion({ lives, providerConfig }))
          ),
        })
      )
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#getIntegration-property
  getById: {
    method: "getIntegration",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#listIntegrations-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Api", group: "ApiGatewayV2" },
        pickKey: pipe(pick(["ApiId"])),
        method: "getIntegrations",
        getParam: "Items",
        config,
        decorate:
          ({ parent: { ApiId, Name, Tags } }) =>
          (live) =>
            pipe(
              () => live,
              defaultsDeep({ ApiId, ApiName: Name }),
              decorate({ endpoint })
            )(),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#createIntegration-property
  create: {
    method: "createIntegration",
    pickCreated: ({ payload }) => pipe(defaultsDeep({ ApiId: payload.ApiId })),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#updateIntegration-property
  update: {
    method: "updateIntegration",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#deleteIntegration-property
  destroy: {
    preDestroy: lambdaRemovePermission,
    method: "deleteIntegration",
    pickId,
    ignoreErrorMessages: ["Cannot delete Integration"],
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { api, lambdaFunction, eventBus, role, listener, vpcLink },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(api, "missing 'api' dependency");
      }),
      () => otherProps,
      omitDefaultIntegrationResponseSelectionExpression,
      defaultsDeep({
        ApiId: getField(api, "ApiId"),
      }),
      when(
        () => vpcLink,
        defaultsDeep({
          ConnectionId: getField(vpcLink, "VpcLinkId"),
        })
      ),
      when(
        () => listener,
        defaultsDeep({
          IntegrationUri: getField(listener, "ListenerArn"),
        })
      ),
      when(
        () => lambdaFunction,
        defaultsDeep({
          IntegrationUri: `arn:${config.partition}:apigateway:${
            config.region
          }:lambda:path/2015-03-31/functions/${getField(
            lambdaFunction,
            "Configuration.FunctionArn"
          )}/invocations`,
        })
      ),
      // when(
      //   () => eventBus,
      //   defaultsDeep({
      //     RequestParameters: { EventBusName: getField(eventBus, "Arn") },
      //   })
      // ),
      when(
        () => role,
        defaultsDeep({
          CredentialsArn: getField(role, "Arn"),
        })
      )
    )(),
});

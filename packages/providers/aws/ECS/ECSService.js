import assert from "node:assert";
import {
  all,
  assign,
  callProp,
  defaultsDeep,
  eq,
  first,
  get,
  identity,
  isDeepEqual,
  last,
  map,
  omit,
  pipe,
  tap,
  when,
} from "riocuru";

import { differenceObject, omitIfEmpty } from "@grucloud/core/Common.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { replaceWithName } from "@grucloud/core/Common.js";

import {
  Tagger,
  buildTagsEcs,
  dependencyTargetGroups,
  dependencyTaskDefinition,
} from "./ECSCommon.js";

const buildArn = () =>
  pipe(
    get("serviceArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const isDeploymentControllerExternal = eq(
  get("deploymentController.type"),
  "EXTERNAL"
);

const filterPayload = pipe(
  when(
    isDeploymentControllerExternal,
    pipe(
      tap((params) => {
        assert(true);
      })
    )
  )
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    when(isDeploymentControllerExternal, pipe(omit(["launchType"]))),
    omitIfEmpty([
      "placementConstraints",
      "placementStrategy",
      "loadBalancers",
      "serviceRegistries",
    ]),
    when(eq(get("propagateTags"), "NONE"), omit(["propagateTags"]))
  );

const THRESHOLD_PATH =
  "deploymentConfiguration.deploymentCircuitBreaker.thresholdConfiguration";

// What AWS sets when the user does not. They are not in propertiesDefault, which is sent to AWS:
// a service with an external deployment controller has no strategy for instance.
const omitDefaults = pipe(
  // Its type and value go together.
  when(
    pipe(
      get(THRESHOLD_PATH),
      isDeepEqual({ type: "BOUNDED_PERCENT", value: 50 })
    ),
    omit([THRESHOLD_PATH])
  ),
  differenceObject({
    healthCheckGracePeriodSeconds: 0,
    deploymentConfiguration: {
      bakeTimeInMinutes: 0,
      strategy: "ROLLING",
      deploymentCircuitBreaker: { resetOnHealthyTask: true },
    },
  })
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html
export const ECSService = ({ compare }) => ({
  type: "Service",
  package: "ecs",
  client: "ECS",
  inferName: () => get("serviceName"),
  findName: () => get("serviceName"),
  findId: () => get("serviceArn"),
  ignoreErrorCodes: ["ClusterNotFoundException", "InvalidParameterException"],
  omitProperties: [
    "taskDefinition",
    "clusterArn",
    "cluster",
    "createdAt",
    "events",
    "deployments",
    "runningCount",
    "pendingCount",
    "status",
    "serviceArn",
    "roleArn",
    "createdBy",
    "networkConfiguration.awsvpcConfiguration.securityGroups",
    "networkConfiguration.awsvpcConfiguration.subnets",
    "taskSets",
  ],
  propertiesDefault: {
    propagateTags: "NONE",
    deploymentController: { type: "ECS" },
  },
  compare: compare({
    filterAll: () =>
      pipe(
        assign({
          cluster: get("clusterArn"),
        }),
        assign({
          loadBalancers: pipe(
            get("loadBalancers"),
            map(omit(["targetGroupArn"]))
          ),
        }),
        omitIfEmpty(["loadBalancers", "serviceRegistries"])
      ),
  }),
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      omitDefaults,
      when(
        get("loadBalancers"),
        assign({
          loadBalancers: pipe(
            get("loadBalancers"),
            map(
              pipe(
                assign({
                  targetGroupArn: pipe(
                    get("targetGroupArn"),
                    replaceWithName({
                      groupType: "ElasticLoadBalancingV2::TargetGroup",
                      path: "id",
                      providerConfig,
                      lives,
                    })
                  ),
                })
              )
            )
          ),
        })
      )
    ),
  dependencies: {
    alarms: {
      type: "MetricAlarm",
      group: "CloudWatch",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("deploymentConfiguration.alarms.alarmNames"),
          map(
            pipe(
              lives.getByName({
                type: "MetricAlarm",
                group: "CloudWatch",
                providerName: config.providerName,
              }),
              get("id")
            )
          )
        ),
    },
    cluster: {
      type: "Cluster",
      group: "ECS",
      parent: true,
      dependencyId: ({ lives, config }) => get("clusterArn"),
    },
    taskDefinition: dependencyTaskDefinition,
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        get("networkConfiguration.awsvpcConfiguration.subnets"),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        get("networkConfiguration.awsvpcConfiguration.securityGroups"),
    },
    targetGroups: dependencyTargetGroups,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#describeServices-property
  getById: {
    pickId: pipe(({ clusterArn, serviceName }) => ({
      cluster: clusterArn,
      services: [serviceName],
    })),
    extraParams: { include: ["TAGS"] },
    method: "describeServices",
    getField: "services",
    ignoreErrorCodes: ["ClusterNotFoundException", "InvalidParameterException"],
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#listServices-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Cluster", group: "ECS" },
        pickKey: pipe(({ clusterName }) => ({ cluster: clusterName })),
        method: "listServices",
        getParam: "serviceArns",
        config,
        decorate: ({ lives, parent: { clusterArn } }) =>
          pipe(
            pipe(
              all({ clusterArn: clusterArn, serviceName: identity }),
              getById({})
            )
          ),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#createService-property
  create: {
    filterPayload,
    method: "createService",
    shouldRetryOnExceptionMessages: [
      "does not have an associated load balancer",
      "Unable to assume the service linked role. Please verify that the ECS service linked role exists.",
    ],
    pickCreated:
      ({ name }) =>
      ({ service }) =>
        pipe(
          tap(() => {
            assert(name);
            assert(service);
          }),
          () => ({ serviceName: name, clusterArn: service.clusterArn })
        )(),
    isInstanceUp: eq(get("status"), "ACTIVE"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#updateService-property
  update: {
    filterParams: ({ payload, live }) =>
      pipe(
        () => payload,
        assign({
          service: get("serviceName"),
          cluster: () => live.clusterArn,
        }),
        omit([
          "launchType",
          "schedulingStrategy",
          "enableECSManagedTags",
          "serviceName",
          "tags",
        ]),
        filterPayload
      )(),
    method: "updateService",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#deleteService-property
  destroy: {
    pickId: all({ service: get("serviceName"), cluster: get("clusterArn") }),
    extraParam: { force: true },
    method: "deleteService",
    isInstanceDown: eq(get("status"), "INACTIVE"),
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
    properties: { tags, ...otherProps },
    dependencies: { cluster, taskDefinition, subnets, securityGroups },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(cluster, "missing 'cluster' dependency");
      }),
      () => otherProps,
      defaultsDeep({
        serviceName: name,
        cluster: getField(cluster, "clusterArn"),
        tags: buildTagsEcs({
          name,
          config,
          namespace,
          tags,
        }),
      }),
      when(
        () => taskDefinition,
        defaultsDeep({
          taskDefinition: getField(taskDefinition, "taskDefinitionArn"),
        })
      ),
      when(
        () => subnets,
        defaultsDeep({
          networkConfiguration: {
            awsvpcConfiguration: {
              subnets: pipe(
                () => subnets,
                map((subnet) => getField(subnet, "SubnetId"))
              )(),
            },
          },
        })
      ),
      when(
        () => securityGroups,
        defaultsDeep({
          networkConfiguration: {
            awsvpcConfiguration: {
              securityGroups: pipe(
                () => securityGroups,
                map((securityGroup) => getField(securityGroup, "GroupId"))
              )(),
            },
          },
        })
      )
    )(),
});

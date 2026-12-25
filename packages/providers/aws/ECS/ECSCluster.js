import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  isEmpty,
  map,
  objOf,
  omit,
  pick,
  pipe,
  size,
  some,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "ECSCluster" });
import { getField } from "@grucloud/core/ProviderCommon.js";

import { throwIfNotAwsError } from "../AwsCommon.js";
import {
  Tagger,
  buildTagsEcs,
  destroyAutoScalingGroupById,
} from "./ECSCommon.js";
import { omitIfEmpty } from "@grucloud/core/Common.js";

const buildArn = () =>
  pipe(
    get("clusterArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const findName = () => get("clusterName");
const findId = () => get("clusterArn");
const pickId = pipe(({ clusterName }) => ({ clusters: [clusterName] }));

const managedByOther = () =>
  pipe(get("tags"), some(eq(get("key"), "AWSBatchServiceTag")));

const decorate = () =>
  pipe(
    //
    omitIfEmpty(["capacityProviders"])
  );

const destroyAutoScalingGroup = ({ endpoint, lives, config }) =>
  pipe(
    tap((params) => {
      assert(lives);
    }),
    get("capacityProviders"),
    map(
      pipe(
        lives.getByName({
          type: "CapacityProvider",
          group: "ECS",
          providerName: config.providerName,
        }),
        get("live.autoScalingGroupProvider.autoScalingGroupArn"),
        destroyAutoScalingGroupById({ lives, config })
      )
    )
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#listContainerInstances-property
const deregisterContainerInstance =
  ({ endpoint }) =>
  (live) =>
    tryCatch(
      pipe(
        () => ({ cluster: live.clusterName }),
        endpoint().listContainerInstances,
        get("containerInstanceArns"),
        tap((containerInstanceArns) => {
          logger.debug(
            `deregisterContainerInstance #size ${size(containerInstanceArns)}`
          );
        }),
        map(
          pipe(
            (containerInstance) => ({
              cluster: live.clusterName,
              containerInstance,
              force: true,
            }),
            endpoint().deregisterContainerInstance
          )
        )
      ),
      throwIfNotAwsError("ClusterNotFoundException")
    )();

export const ECSCluster = ({ compare }) => ({
  type: "Cluster",
  package: "ecs",
  client: "ECS",
  inferName: findName,
  findName,
  findId,
  ignoreErrorCodes: ["ClusterNotFoundException", "InvalidParameterException"],
  managedByOther,
  propertiesDefault: {
    defaultCapacityProviderStrategy: [],
    settings: [
      {
        name: "containerInsights",
        value: "disabled",
      },
    ],
    configuration: {
      executeCommandConfiguration: {
        logging: "DEFAULT",
      },
    },
  },
  compare: compare({}),
  omitProperties: [
    "clusterArn",
    "status",
    "registeredContainerInstancesCount",
    "runningTasksCount",
    "pendingTasksCount",
    "activeServicesCount",
    "statistics",
    "attachments",
    "attachmentsStatus",
    "configuration.executeCommandConfiguration.kmsKeyId",
    "serviceConnectDefaults",
  ],
  filterLive: () =>
    pipe(
      pick([
        "clusterName",
        "settings",
        "capacityProviders",
        "configuration",
        "defaultCapacityProviderStrategy",
      ])
    ),
  dependencies: {
    capacityProviders: {
      type: "CapacityProvider",
      group: "ECS",
      list: true,
      excludeDefaultDependencies: true,
      dependencyIds: ({ lives, config }) => pipe(get("capacityProviders")),
    },
    kmsKey: {
      type: "Key",
      group: "KMS",
      dependencyId: ({ lives, config }) =>
        get("configuration.executeCommandConfiguration.kmsKeyId"),
    },
    s3Bucket: {
      type: "Bucket",
      group: "S3",
      dependencyId: ({ lives, config }) =>
        get(
          "configuration.executeCommandConfiguration.logConfiguration.s3BucketName"
        ),
    },
    cloudWatchLogGroup: {
      type: "LogGroup",
      group: "CloudWatchLogs",
      dependencyId: ({ lives, config }) =>
        get(
          "configuration.executeCommandConfiguration.logConfiguration.cloudWatchLogGroupName"
        ),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#describeClusters-property
  getById: {
    pickId: pipe(
      pickId,
      defaultsDeep({
        include: [
          "CONFIGURATIONS",
          "ATTACHMENTS",
          "STATISTICS",
          "SETTINGS",
          "TAGS",
        ],
      })
    ),
    method: "describeClusters",
    getField: "clusters",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#listClusters-property
  getList: {
    method: "listClusters",
    getParam: "clusterArns",
    decorate: ({ getById }) =>
      pipe(
        tap((cluster) => {
          assert(cluster);
        }),
        objOf("clusterName"),
        getById
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#createCluster-property
  create: {
    method: "createCluster",
    filterPayload: omit(["Tags"]),
    pickCreated:
      ({ payload }) =>
      () =>
        payload,
    // PROVISIONING while the capacity providers are being attached
    isInstanceUp: eq(get("status"), "ACTIVE"),
    isInstanceError: eq(get("status"), "FAILED"),
    getErrorMessage: get("attachmentsStatus", "error"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#updateCluster-property
  update: {
    filterParams: ({ payload }) =>
      pipe(
        tap((param) => {
          assert(payload.clusterName);
        }),
        () => payload,
        assign({ cluster: get("clusterName") }),
        pick(["cluster", "settings", "configuration"])
      )(),
    method: "updateCluster",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#deleteCluster-property
  destroy: {
    pickId: ({ clusterName }) => ({ cluster: clusterName }),
    preDestroy: ({ endpoint, lives, config }) =>
      pipe(
        tap(deregisterContainerInstance({ endpoint, lives, config })),
        tap(destroyAutoScalingGroup({ endpoint, lives, config }))
      ),
    method: "deleteCluster",
    isInstanceDown: eq(get("status"), "INACTIVE"),
    ignoreErrorCodes: ["ClusterNotFoundException"],
    ignoreErrorMessages: [
      "The specified cluster is inactive. Specify an active cluster and try again.",
    ],
  },
  getByName: ({ getById }) =>
    pipe(({ name }) => ({ clusterName: name }), getById({})),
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
    dependencies: { capacityProviders, kmsKey },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTagsEcs({
          name,
          config,
          namespace,
          tags,
        }),
      }),
      unless(
        () => isEmpty(capacityProviders),
        defaultsDeep({
          capacityProviders: pipe(
            () => capacityProviders,
            map((capacityProvider) => getField(capacityProvider, "name"))
          )(),
        })
      ),
      when(
        () => kmsKey,
        defaultsDeep({
          configuration: {
            executeCommandConfiguration: { kmsKeyId: getField(kmsKey, "Arn") },
          },
        })
      )
    )(),
});

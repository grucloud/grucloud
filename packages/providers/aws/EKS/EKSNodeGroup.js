import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  find,
  get,
  map,
  omit,
  pick,
  pipe,
  pluck,
  switchCase,
  tap,
  when,
  all,
  identity,
} from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "EKSNodeGroup" });
import { tos } from "@grucloud/core/tos.js";

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { nodeGroupItems } from "./EKSCost.js";
import { Tagger, waitForUpdate } from "./EKSCommon.js";

const omitLaunchTemplateProps = pipe(
  when(get("launchTemplate"), omit(["instanceTypes", "amiType", "diskSize"])),
  omit(["launchTemplate"])
);

const buildArn = () =>
  pipe(
    get("nodegroupArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ nodegroupName, clusterName }) => {
    assert(nodegroupName);
    assert(clusterName);
  }),
  pick(["nodegroupName", "clusterName"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    omitIfEmpty(["labels"])
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EKS.html
export const EKSNodeGroup = ({ compare, cost }) => ({
  type: "NodeGroup",
  cost: cost.costWith(nodeGroupItems(cost)),
  package: "eks",
  client: "EKS",
  inferName: () =>
    pipe(
      get("nodegroupName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("nodegroupName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("nodegroupArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    cluster: {
      type: "Cluster",
      group: "EKS",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("clusterName"),
          lives.getByName({
            type: "Cluster",
            group: "EKS",
            providerName: config.providerName,
          }),
          get("id")
        ),
    },
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) => get("subnets"),
    },
    role: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("nodeRole"),
          tap((nodeRole) => {
            assert(nodeRole);
          })
        ),
    },
    launchTemplate: {
      type: "LaunchTemplate",
      group: "EC2",
      dependencyId: ({ lives, config }) => get("launchTemplate.id"),
    },
    autoScaling: {
      type: "AutoScalingGroup",
      group: "AutoScaling",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("resources.autoScalingGroups"),
          pluck("name"),
          map((name) =>
            pipe(
              lives.getByType({
                type: "AutoScalingGroup",
                group: "AutoScaling",
                providerName: config.providerName,
              }),
              find(eq(get("live.AutoScalingGroupName"), name)),
              get("id")
            )()
          )
        ),
    },
  },
  propertiesDefault: {
    resourcesVpcConfig: {
      endpointPublicAccess: true,
      endpointPrivateAccess: false,
    },
  },
  omitProperties: [
    "arn",
    "endpoint",
    "resourcesVpcConfig.clusterSecurityGroupId",
    "resourcesVpcConfig.vpcId",
    "resourcesVpcConfig.subnetIds",
    "resourcesVpcConfig.publicAccessCidrs",
    "kubernetesNetworkConfig",
    "identity",
    "logging",
    "certificateAuthority",
    "clientRequestToken",
    "eks.2",
    "version",
    "platformVersion",
  ],
  compare: compare({
    filterTarget: () =>
      pipe(
        pick([
          "amiType",
          "capacityType",
          "diskSize",
          "instanceTypes",
          "scalingConfig",
          "diskSize",
        ])
      ),
    filterLive: () =>
      pipe(
        pick([
          "amiType",
          "capacityType",
          "diskSize",
          "instanceTypes",
          "scalingConfig",
          "diskSize",
          "launchTemplate",
        ]),
        omitLaunchTemplateProps
      ),
  }),
  filterLive: () =>
    pipe(
      pick([
        "nodegroupName",
        "capacityType",
        "scalingConfig",
        "instanceTypes",
        "amiType",
        "labels",
        "diskSize",
        "launchTemplate",
      ]),
      omitLaunchTemplateProps
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EKS.html#getNodeGroup-property
  getById: {
    method: "describeNodegroup",
    getField: "nodegroup",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EKS.html#listNodeGroups-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Cluster", group: "EKS" },
        pickKey: pipe(
          tap(({ name }) => {
            assert(name);
          }),
          ({ name }) => ({ clusterName: name })
        ),
        method: "listNodegroups",
        getParam: "nodegroups",
        config,
        decorate: ({ lives, parent: { name } }) =>
          pipe(
            tap(() => {
              assert(name);
            }),
            (nodegroupName) => ({ clusterName: name, nodegroupName }),
            getById({})
          ),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EKS.html#createNodeGroup-property
  create: {
    method: "createNodegroup",
    pickId,
    pickCreated: () => get("nodegroup"),
    isInstanceError: eq(get("status"), "CREATE_FAILED"),
    isInstanceUp: eq(get("status"), "ACTIVE"),
    configIsUp: { retryCount: 12 * 25, retryDelay: 5e3 },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EKS.html#updateNodeGroup-property
  update:
    ({ endpoint, getById }) =>
    ({ name, payload, live, diff }) =>
      pipe(
        tap(() => {
          logger.info(`updateNodegroupConfig: ${name}`);
          logger.debug(tos({ payload, diff, live }));
        }),
        () => payload,
        pick([
          "clusterName",
          "nodegroupName",
          //"labels", //TODO
          "scalingConfig",
          //"taints", //TODO
          "updateConfig",
        ]),
        endpoint().updateNodegroupConfig,
        get("update"),
        tap((result) => {
          logger.info(`updateNodegroupConfig: ${tos({ result })}`);
        }),
        get("id"),
        all({
          name: () => live.clusterName,
          nodegroupName: () => live.nodegroupName,
          updateId: identity,
        }),
        waitForUpdate({ endpoint })
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EKS.html#deleteNodeGroup-property
  destroy: {
    method: "deleteNodegroup",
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
    properties: { tags, ...otherProps },
    dependencies: { cluster, role, subnets, launchTemplate },
    config,
  }) =>
    pipe(
      () => otherProps,
      tap((params) => {
        assert(cluster, "missing 'cluster' dependency");
        assert(role, "missing 'role' dependency");
        assert(subnets, "missing 'subnets' dependency");
      }),
      defaultsDeep({
        subnets: pipe(
          subnets,
          map((subnet) => getField(subnet, "SubnetId"))
        ),
        nodeRole: getField(role, "Arn"),
        clusterName: cluster.config.name,
        nodegroupName: name,
        capacityType: "ON_DEMAND",
        scalingConfig: {
          minSize: 1,
          maxSize: 1,
          desiredSize: 1,
        },
        tags: buildTagsObject({ config, namespace, name, userTags: tags }),
      }),
      defaultsDeep(
        switchCase(
          () => launchTemplate,
          () => ({
            launchTemplate: {
              id: getField(launchTemplate, "LaunchTemplateId"),
            },
          }),
          // Without amiType, EKS chooses the image for the version of the cluster.
          () => ({
            instanceTypes: ["t3.medium"],
            diskSize: 20,
          })
        )()
      )
    )(),
});

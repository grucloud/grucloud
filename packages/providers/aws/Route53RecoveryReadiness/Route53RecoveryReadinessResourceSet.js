import assert from "node:assert";
import {
  assign,
  callProp,
  defaultsDeep,
  eq,
  filterOut,
  flatMap,
  get,
  isEmpty,
  map,
  omit,
  pick,
  pipe,
  pluck,
  switchCase,
  tap,
} from "riocuru";
import { buildTagsObject } from "@grucloud/core/Common.js";
import { replaceWithName } from "@grucloud/core/Common.js";

import { Tagger } from "./Route53RecoveryReadinessCommon.js";

const buildArn = () =>
  pipe(
    get("ResourceSetArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const ResourceSetDependencies = {
  apiGatewayStage: { type: "Stage", group: "APIGateway" },
  apiGatewayV2Stage: { type: "Stage", group: "ApiGatewayV2" },
  autoScalingGroup: { type: "AutoScalingGroup", group: "AutoScaling" },
  cloudWatchAlarm: {
    type: "MetricAlarm",
    group: "CloudWatch",
    resourceSetType: "Alarm",
  },
  customerGateway: { type: "CustomerGateway", group: "EC2" },
  dynamoDBTable: { type: "Table", group: "DynamoDB" },
  ec2Volume: { type: "Volume", group: "EC2" },
  elbV2LoadBalancer: { type: "LoadBalancer", group: "ElasticLoadBalancingV2" },
  lambdaFunction: { type: "Function", group: "Lambda" },
  //TODO
  //mskCluster: { type: "Cluster", group: "MSK" },
  rdsDBCluster: { type: "DBCluster", group: "RDS" },
  route53HealthCheck: { type: "HealthCheck", group: "Route53" },
  sqsQueue: { type: "Queue", group: "SQS" },
  snsTopic: { type: "Topic", group: "SNS" },
  snsSubscription: { type: "Subscription", group: "SNS" },
  vpc: { type: "Vpc", group: "EC2" },
  vpnConnection: { type: "VpnConnection", group: "EC2" },
  vpnGateway: { type: "VpnGateway", group: "EC2" },
  //TODO
  route53RecoveryReadinessDNSTargetResource: {
    type: "DNSTargetResource",
    group: "Route53RecoveryReadiness",
  },
};

// AWS writes some types in another way than gc, "AWS::EC2::VPC" for EC2::Vpc
const isSameType = ({ group, resourceSetType }) =>
  pipe(
    get("ResourceSetType"),
    callProp("toLowerCase"),
    eq(`AWS::${group}::${resourceSetType}`.toLowerCase())
  );

// The resources of a set all have the same type
const toDependency = ({ type, group, resourceSetType = type }) => ({
  type,
  group,
  list: true,
  dependencyIds: () =>
    switchCase(
      isSameType({ group, resourceSetType }),
      pipe(get("Resources"), pluck("ResourceArn"), filterOut(isEmpty)),
      []
    ),
});

const resourceDependencies = pipe(ResourceSetDependencies, map(toDependency));

const pickId = pipe(pick(["ResourceSetName"]));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryReadiness.html
export const Route53RecoveryReadinessResourceSet = ({}) => ({
  type: "ResourceSet",
  package: "route53-recovery-readiness",
  client: "Route53RecoveryReadiness",
  region: "us-west-2",
  inferName: () => get("ResourceSetName"),
  findName: () => pipe(get("ResourceSetName")),
  findId: () => pipe(get("ResourceSetArn")),

  dependencies: {
    cells: {
      type: "Cell",
      group: "Route53RecoveryReadiness",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("Resources"), flatMap(get("ReadinessScopes"))),
    },
    ...resourceDependencies,
  },

  omitProperties: ["ResourceSetArn"],
  filterLive:
    ({ lives, providerConfig }) =>
    (live) =>
      pipe(
        () => live,
        assign({
          Resources: pipe(
            get("Resources"),
            map(
              assign({
                ReadinessScopes: pipe(
                  get("ReadinessScopes"),
                  map(
                    replaceWithName({
                      groupType: "Route53RecoveryReadiness::Cell",
                      providerConfig,
                      lives,
                      path: "id",
                    })
                  )
                ),
                ResourceArn: pipe(
                  get("ResourceArn"),
                  replaceWithName({
                    groupType: pipe(
                      () => live.ResourceSetType,
                      callProp("replace", "AWS::", "")
                    )(),
                    providerConfig,
                    lives,
                    path: "id",
                  })
                ),
              })
            )
          ),
        })
      )(),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryReadiness.html#getResourceSet-property
  getById: {
    method: "getResourceSet",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryReadiness.html#listResourceSets-property
  getList: {
    method: "listResourceSets",
    getParam: "ResourceSets",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryReadiness.html#createResourceSet-property
  create: {
    method: "createResourceSet",
    pickCreated: ({ payload }) =>
      pipe(
        tap((params) => {
          assert(true);
        })
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryReadiness.html#updateResourceSet-property
  update: {
    method: "updateResourceSet",
    filterParams: ({ payload, live }) => pipe(() => payload, omit(["Tags"]))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryReadiness.html#deleteResourceSet-property
  destroy: { method: "deleteResourceSet", pickId },
  getByName: ({ getList, endpoint, getById }) =>
    pipe(({ name }) => ({ ResourceSetName: name }), getById({})),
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
        ResourceSetName: name,
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      })
    )(),
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NodeHttpHandler } from "@grucloud/node-http-handler";
import { configProviderDefault } from "@grucloud/core/Common.js";
import {
  all,
  and,
  assign,
  eq,
  find,
  get,
  isString,
  last,
  pipe,
  split,
  startsWith,
  switchCase,
  tap,
  unless,
  join,
  map,
  objOf,
} from "riocuru";
import createAPIGateway from "../APIGateway/ApiGatewaySpec.js";
import createAppRunner from "../AppRunner/AppRunnerSpec.js";
import createAppStream from "../AppStream/AppStreamSpec.js";
import createAutoScaling from "../AutoScaling/AutoScalingSpec.js";
import createCloudFormation from "../CloudFormation/CloudFormationSpec.js";
import createCloudHSMV2 from "../CloudHSMV2/CloudHSMV2Spec.js";
import createCloudWatchLogs from "../CloudWatchLogs/CloudWatchLogsSpec.js";
import createCodeArtifact from "../CodeArtifact/CodeArtifactSpec.js";
import createCodeCommit from "../CodeCommit/CodeCommitSpec.js";
import createCodeDeploy from "../CodeDeploy/CodeDeploySpec.js";
import createComprehend from "../Comprehend/ComprehendSpec.js";
import createCostExplorer from "../CostExplorer/CostExplorerSpec.js";
import createDirectConnect from "../DirectConnect/DirectConnectSpec.js";
import createDMS from "../DMS/DMSSpec.js";
import createDocDB from "../DocDB/DocDBSpec.js";
import createECS from "../ECS/ECSSpec.js";
import createEFS from "../EFS/EFSSpec.js";
import createElastiCache from "../ElastiCache/ElastiCacheSpec.js";
import createELB from "../ElasticLoadBalancingV2/ELBSpec.js";
import createFirehose from "../Firehose/FirehoseSpec.js";
import createGlobalAccelerator from "../GlobalAccelerator/GlobalAcceleratorSpec.js";
import createIVS from "../IVS/IVSSpec.js";
import createKendra from "../Kendra/KendraSpec.js";
import createKinesis from "../Kinesis/KinesisSpec.js";
import createLambda from "../Lambda/LambdaSpec.js";
import createMacie2 from "../Macie2/Macie2Spec.js";
import createMemoryDB from "../MemoryDB/MemoryDBSpec.js";
import createOAM from "../OAM/OAMSpec.js";
import createQuickSight from "../QuickSight/QuickSightSpec.js";
import createRDS from "../RDS/RdsSpec.js";
import createRedshift from "../Redshift/RedshiftSpec.js";
import createSageMaker from "../SageMaker/SageMakerSpec.js";
import createSSOAdmin from "../SSOAdmin/SSOAdminSpec.js";
import createStorageGateway from "../StorageGateway/StorageGatewaySpec.js";
import createVpcLattice from "../VpcLattice/VpcLatticeSpec.js";

// The changes of existing resources, with an AWS whose answers change after an update

const config = {
  ...configProviderDefault,
  region: "us-east-1",
  partition: "aws",
  accountId: () => "123456789012",
  projectName: "project",
  stage: "dev",
  providerName: "aws",
  retryDelay: 1,
  retryCount: 5,
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const lives = {
  getById: () => () => undefined,
  getByType: () => () => [],
  getByName: () => () => undefined,
};

// The requests are in JSON, or in a form with the older services
const parseBody = switchCase(
  startsWith("{"),
  JSON.parse,
  pipe((body) => new URLSearchParams(body), Object.fromEntries)
);

const isForm = pipe(
  get("headers.content-type", ""),
  startsWith("application/x-www-form-urlencoded")
);

// The services with a REST API have no name of operation: "GET /path"
const toAction = ({ headers, method, path }) =>
  pipe(
    headers,
    get("x-amz-target", `${method} ${path}`),
    split(/\.(?=\w+$)/),
    last
  );

const toRequest = pipe(
  assign({ input: pipe(get("body", ""), parseBody) }),
  switchCase(
    isForm,
    ({ input: { Action, Version, ...input } }) => ({ action: Action, input }),
    all({ action: toAction, input: get("input") })
  )
);

const isRead = pipe(get("action"), (action) =>
  /^(Describe|List|Get|GET )/.test(action)
);

const toResponse = pipe(
  unless(isString, (answer = {}) => JSON.stringify(answer)),
  (body) => ({ response: { statusCode: 200, headers: {}, body } })
);

// AWS answers with "before", and with "after" once it has got an update
const mockAws = ({ t, before, after }) =>
  pipe(
    { answers: before, updates: [] },
    tap((state) =>
      t.mock.method(
        NodeHttpHandler.prototype,
        "handle",
        pipe(
          toRequest,
          tap(
            unless(isRead, (request) => {
              state.updates.push(request);
              state.answers = { ...before, ...after };
            })
          ),
          ({ action }) => state.answers[action],
          toResponse
        )
      )
    )
  );

const getSpec = ({ createSpecs, type }) =>
  pipe({}, createSpecs, find(eq(get("type"), type)));

const toPayload = ({ client, properties, dependencies = {} }) =>
  client.configDefault({
    name: "my-resource",
    namespace: "",
    properties,
    dependencies,
    config,
  });

const getDiff = ({ spec, payload, live }) =>
  spec.compare({ ...spec, target: payload, live });

const getLive = ({ client, id }) => client.getById({ lives, config })(id);

const update = ({ client, spec, payload, diff, live }) =>
  client.update({
    name: "my-resource",
    payload,
    diff,
    live,
    lives,
    config,
    compare: spec.compare,
    programOptions: {},
  });

const checkSame = pipe(getDiff, (diff) =>
  assert.equal(diff.hasDataDiff, false, JSON.stringify(diff.liveDiff))
);

// Checks that nothing is to change at first, then changes the resource.
// Gives the updates which AWS has got.
const change = pipe(
  assign({ aws: mockAws, spec: getSpec }),
  assign({ client: ({ spec }) => spec.Client({ spec, config }) }),
  assign({ live: getLive, payload: toPayload }),
  tap(checkSame),
  assign({
    properties: ({ properties, changes }) => ({ ...properties, ...changes }),
    dependencies: ({ dependencies, newDependencies }) => ({
      ...dependencies,
      ...newDependencies,
    }),
  }),
  assign({ payload: toPayload }),
  assign({ diff: getDiff }),
  tap(({ diff }) => assert(diff.hasDataDiff, "the change is not detected")),
  tap(update),
  assign({ live: getLive }),
  tap(checkSame),
  get("aws.updates")
);

const STREAM = {
  StreamName: "my-stream",
  StreamARN: "arn:stream",
  StreamStatus: "ACTIVE",
  StreamModeDetails: { StreamMode: "PROVISIONED" },
  RetentionPeriodHours: 24,
  EncryptionType: "NONE",
  Shards: [],
};

const toStreamAnswers = ({ shards = 1, ...stream }) => ({
  DescribeStream: { StreamDescription: { ...STREAM, ...stream } },
  DescribeStreamSummary: {
    StreamDescriptionSummary: { ...STREAM, ...stream, OpenShardCount: shards },
  },
  ListTagsForStream: { Tags: [] },
});

const toStream = ({ title, changes, before = {}, after, expected }) => ({
  title: `Kinesis Stream: ${title}`,
  createSpecs: createKinesis,
  type: "Stream",
  id: { StreamName: "my-stream" },
  properties: { StreamName: "my-stream", ShardCount: 1, ...before },
  changes,
  before: toStreamAnswers(before),
  after: toStreamAnswers({ ...before, ...after }),
  expected,
});

const S3 = {
  RoleARN: "arn:role",
  BucketARN: "arn:bucket",
  BufferingHints: { IntervalInSeconds: 300, SizeInMBs: 5 },
};

const HTTP = {
  RoleARN: "arn:role",
  EndpointConfiguration: { Name: "http", Url: "https://example.com" },
};

const toDelivery = ({ VersionId, ...destination }) => ({
  DescribeDeliveryStream: {
    DeliveryStreamDescription: {
      DeliveryStreamName: "my-delivery",
      DeliveryStreamStatus: "ACTIVE",
      DeliveryStreamType: "DirectPut",
      VersionId,
      Destinations: [{ DestinationId: "destinationId-1", ...destination }],
    },
  },
  ListTagsForDeliveryStream: { Tags: [] },
});

const FIREHOSE = {
  createSpecs: createFirehose,
  type: "DeliveryStream",
  id: { DeliveryStreamName: "my-delivery" },
};

const DESTINATION = {
  DeliveryStreamName: "my-delivery",
  CurrentDeliveryStreamVersionId: "1",
  DestinationId: "destinationId-1",
};

const toXml = (toItem) => pipe(map(toItem), join(""));

const toZones = toXml((id) => `<member><SubnetId>${id}</SubnetId></member>`);

const toMembers = toXml((id) => `<member>${id}</member>`);

const toSourceIds = toXml((id) => `<SourceId>${id}</SourceId>`);

const toLoadBalancer = ({ type = "ipv4", subnets, groups }) => ({
  DescribeLoadBalancers: `<DescribeLoadBalancersResponse><DescribeLoadBalancersResult><LoadBalancers><member><LoadBalancerArn>arn:lb</LoadBalancerArn><LoadBalancerName>my-lb</LoadBalancerName><Scheme>internet-facing</Scheme><Type>application</Type><IpAddressType>${type}</IpAddressType><State><Code>active</Code></State><AvailabilityZones>${toZones(
    subnets
  )}</AvailabilityZones><SecurityGroups>${toMembers(
    groups
  )}</SecurityGroups></member></LoadBalancers></DescribeLoadBalancersResult></DescribeLoadBalancersResponse>`,
  DescribeTags:
    "<DescribeTagsResponse><DescribeTagsResult><TagDescriptions></TagDescriptions></DescribeTagsResult></DescribeTagsResponse>",
  SetSubnets: "<SetSubnetsResponse/>",
  SetSecurityGroups: "<SetSecurityGroupsResponse/>",
  SetIpAddressType: "<SetIpAddressTypeResponse/>",
});

const toSubnets = map((SubnetId) => ({ live: { SubnetId } }));

const toGroups = map((GroupId) => ({ live: { GroupId } }));

const toSubscription = ({ ids, enabled }) => ({
  DescribeEventSubscriptions: `<DescribeEventSubscriptionsResponse><DescribeEventSubscriptionsResult><EventSubscriptionsList><EventSubscription><CustSubscriptionId>my-sub</CustSubscriptionId><SnsTopicArn>arn:topic</SnsTopicArn><Status>active</Status><SourceType>cluster</SourceType><SourceIdsList>${toSourceIds(
    ids
  )}</SourceIdsList><Enabled>${enabled}</Enabled></EventSubscription></EventSubscriptionsList></DescribeEventSubscriptionsResult></DescribeEventSubscriptionsResponse>`,
  ModifyEventSubscription: "<ModifyEventSubscriptionResponse/>",
});

const toGlobalGroup = (node) => ({
  DescribeGlobalReplicationGroups: `<DescribeGlobalReplicationGroupsResponse><DescribeGlobalReplicationGroupsResult><GlobalReplicationGroups><GlobalReplicationGroup><GlobalReplicationGroupId>abcd-my-group</GlobalReplicationGroupId><Status>available</Status><GlobalReplicationGroupDescription> </GlobalReplicationGroupDescription><CacheNodeType>${node}</CacheNodeType></GlobalReplicationGroup></GlobalReplicationGroups></DescribeGlobalReplicationGroupsResult></DescribeGlobalReplicationGroupsResponse>`,
  ModifyGlobalReplicationGroup: "<ModifyGlobalReplicationGroupResponse/>",
});

const toSubnetGroup = (ids) => ({
  DescribeSubnetGroups: {
    SubnetGroups: [
      {
        Name: "my-group",
        ARN: "arn:group",
        Description: "",
        Subnets: pipe(ids, map(objOf("Identifier"))),
      },
    ],
  },
  ListTags: { TagList: [] },
});

const toEndpoint = (Port) => ({
  DescribeEndpoints: {
    Endpoints: [
      {
        EndpointArn: "arn:endpoint",
        EndpointIdentifier: "my-endpoint",
        EndpointType: "SOURCE",
        EngineName: "mysql",
        Port,
      },
    ],
  },
  ListTagsForResource: { TagList: [] },
});

const COST_RULE = { Value: "a", Rule: { Dimensions: { Key: "REGION" } } };

const toCostCategory = (DefaultValue) => ({
  DescribeCostCategoryDefinition: {
    CostCategory: {
      CostCategoryArn: "arn:cost",
      Name: "my-cost",
      RuleVersion: "CostCategoryExpression.v1",
      Rules: [COST_RULE],
      DefaultValue,
    },
  },
  ListTagsForResource: { ResourceTags: [] },
});

const toInterface = (mtu) => ({
  DescribeVirtualInterfaces: {
    virtualInterfaces: [
      {
        virtualInterfaceId: "dxvif-1",
        virtualInterfaceName: "my-vif",
        virtualInterfaceType: "private",
        connectionId: "dxcon-1",
        vlan: 100,
        mtu,
      },
    ],
  },
});

const RULE = { Version: "2018-11-08", Statements: [] };

const NEW_RULE = { ...RULE, DestinationReferences: ["refs/heads/main"] };

const toTemplate = ({ content, description }) => ({
  GetApprovalRuleTemplate: {
    approvalRuleTemplate: {
      approvalRuleTemplateName: "my-template",
      approvalRuleTemplateDescription: description,
      approvalRuleTemplateContent: JSON.stringify(content),
    },
  },
});

const toPolicy = (Effect) => ({
  Version: "2012-10-17",
  Statement: [{ Effect, Action: "logs:PutLogEvents", Resource: "*" }],
});

const toPolicies = (policy) => ({
  DescribeResourcePolicies: {
    resourcePolicies: [
      { policyName: "my-policy", policyDocument: JSON.stringify(policy) },
    ],
  },
});

const MOUNT_TARGETS = "/2015-02-01/mount-targets";

const toMountTarget = (SecurityGroups) => ({
  [`GET ${MOUNT_TARGETS}`]: {
    MountTargets: [
      {
        MountTargetId: "fsmt-1",
        FileSystemId: "fs-1",
        SubnetId: "subnet-1",
        LifeCycleState: "available",
      },
    ],
  },
  [`GET ${MOUNT_TARGETS}/fsmt-1/security-groups`]: { SecurityGroups },
});

const MOUNT_TARGET = {
  createSpecs: createEFS,
  type: "MountTarget",
  id: { MountTargetId: "fsmt-1" },
  properties: {},
  before: toMountTarget(["sg-2", "sg-1"]),
};

const toMountTargetDependencies = (ids) => ({
  fileSystem: { live: { FileSystemId: "fs-1" } },
  subnet: { live: { SubnetId: "subnet-1" } },
  securityGroups: toGroups(ids),
});

const toPermission = ({ id, service = "sns" }) => ({
  Action: "lambda:InvokeFunction",
  FunctionName: "my-function",
  Principal: `${service}.amazonaws.com`,
  StatementId: id,
});

const toPermissions = map(pipe(objOf("id"), toPermission));

const toStatement = ({ Action, Principal, StatementId }) => ({
  Sid: StatementId,
  Effect: "Allow",
  Action,
  Principal: { Service: Principal },
});

const LAMBDA_POLICY = "/2015-03-31/functions/my-function/policy";

const toLambdaPolicy = (permissions) => ({
  [`GET ${LAMBDA_POLICY}`]: {
    Policy: JSON.stringify({ Statement: permissions.map(toStatement) }),
  },
});

const LAMBDA_PERMISSION = {
  createSpecs: createLambda,
  type: "Permission",
  id: { FunctionName: "my-function" },
  properties: {
    Permissions: [toPermission({ id: "b" }), toPermission({ id: "a" })],
  },
  dependencies: {
    lambdaFunction: {
      config: { Configuration: { FunctionName: "my-function" } },
    },
  },
  before: toLambdaPolicy([
    toPermission({ id: "a" }),
    toPermission({ id: "b" }),
  ]),
};

const toAppStreamUser = (Enabled) => ({
  DescribeUsers: {
    Users: [
      { UserName: "other@example.com", AuthenticationType: "USERPOOL" },
      {
        UserName: "me@example.com",
        FirstName: "me",
        AuthenticationType: "USERPOOL",
        Enabled,
      },
    ],
  },
});

const toAppStreamScenario = ({ enabled, method }) => ({
  title: `AppStream User: ${method}`,
  createSpecs: createAppStream,
  type: "User",
  id: { UserName: "me@example.com" },
  properties: {
    UserName: "me@example.com",
    FirstName: "me",
    Enabled: !enabled,
  },
  changes: { Enabled: enabled },
  before: toAppStreamUser(!enabled),
  after: toAppStreamUser(enabled),
  expected: {
    [method]: { UserName: "me@example.com", AuthenticationType: "USERPOOL" },
  },
});

const toEndpoints = map(objOf("EndpointId"));

const DESTINATIONS = [{ FromPort: 80, ToPort: 81, Protocols: ["TCP"] }];

const toCustomRoutingGroup = (ids) => ({
  DescribeCustomRoutingEndpointGroup: {
    EndpointGroup: {
      EndpointGroupArn: "arn:group",
      EndpointGroupRegion: "us-east-1",
      DestinationDescriptions: DESTINATIONS,
      EndpointDescriptions: toEndpoints(ids),
    },
  },
});

const SCENARIOS = [
  toStream({
    title: "number of shards",
    changes: { ShardCount: 2 },
    after: { shards: 2 },
    expected: {
      UpdateShardCount: {
        StreamName: "my-stream",
        TargetShardCount: 2,
        ScalingType: "UNIFORM_SCALING",
      },
    },
  }),
  toStream({
    title: "on demand, with a longer retention",
    changes: {
      StreamModeDetails: { StreamMode: "ON_DEMAND" },
      RetentionPeriodHours: 48,
    },
    after: {
      StreamModeDetails: { StreamMode: "ON_DEMAND" },
      RetentionPeriodHours: 48,
      shards: 4,
    },
    expected: {
      UpdateStreamMode: {
        StreamARN: "arn:stream",
        StreamModeDetails: { StreamMode: "ON_DEMAND" },
      },
      IncreaseStreamRetentionPeriod: {
        StreamName: "my-stream",
        RetentionPeriodHours: 48,
      },
    },
  }),
  toStream({
    title: "back to the default retention",
    before: { RetentionPeriodHours: 48 },
    changes: { RetentionPeriodHours: undefined },
    after: { RetentionPeriodHours: 24 },
    expected: {
      DecreaseStreamRetentionPeriod: {
        StreamName: "my-stream",
        RetentionPeriodHours: 24,
      },
    },
  }),
  toStream({
    title: "encryption",
    changes: { EncryptionType: "KMS", KeyId: "alias/my-key" },
    after: { EncryptionType: "KMS", KeyId: "alias/my-key" },
    expected: {
      StartStreamEncryption: {
        StreamName: "my-stream",
        EncryptionType: "KMS",
        KeyId: "alias/my-key",
      },
    },
  }),
  toStream({
    title: "no more encryption",
    before: { EncryptionType: "KMS", KeyId: "alias/my-key" },
    changes: { EncryptionType: "NONE", KeyId: undefined },
    after: { EncryptionType: "NONE", KeyId: undefined },
    expected: {
      StopStreamEncryption: {
        StreamName: "my-stream",
        EncryptionType: "KMS",
        KeyId: "alias/my-key",
      },
    },
  }),
  {
    ...FIREHOSE,
    title: "Firehose DeliveryStream: S3 destination and its backup",
    properties: {
      DeliveryStreamName: "my-delivery",
      DeliveryStreamType: "DirectPut",
      ExtendedS3DestinationConfiguration: {
        ...S3,
        CloudWatchLoggingOptions: { Enabled: false },
        S3BackupConfiguration: S3,
      },
    },
    changes: {
      ExtendedS3DestinationConfiguration: {
        ...S3,
        Prefix: "logs/",
        S3BackupConfiguration: S3,
      },
    },
    before: toDelivery({
      VersionId: "1",
      ExtendedS3DestinationDescription: {
        ...S3,
        CloudWatchLoggingOptions: { Enabled: false },
        S3BackupDescription: S3,
      },
    }),
    after: toDelivery({
      VersionId: "2",
      ExtendedS3DestinationDescription: {
        ...S3,
        Prefix: "logs/",
        S3BackupDescription: S3,
      },
    }),
    expected: {
      UpdateDestination: {
        ...DESTINATION,
        ExtendedS3DestinationUpdate: {
          ...S3,
          Prefix: "logs/",
          S3BackupUpdate: S3,
        },
      },
    },
  },
  {
    ...FIREHOSE,
    title: "Firehose DeliveryStream: HTTP destination",
    properties: {
      DeliveryStreamName: "my-delivery",
      HttpEndpointDestinationConfiguration: {
        ...HTTP,
        EndpointConfiguration: {
          ...HTTP.EndpointConfiguration,
          AccessKey: "secret",
        },
        S3Configuration: S3,
      },
    },
    changes: {
      HttpEndpointDestinationConfiguration: {
        ...HTTP,
        S3BackupMode: "AllData",
        S3Configuration: S3,
      },
    },
    before: toDelivery({
      VersionId: "1",
      HttpEndpointDestinationDescription: {
        ...HTTP,
        S3DestinationDescription: S3,
      },
    }),
    after: toDelivery({
      VersionId: "2",
      HttpEndpointDestinationDescription: {
        ...HTTP,
        S3BackupMode: "AllData",
        S3DestinationDescription: S3,
      },
    }),
    expected: {
      UpdateDestination: {
        ...DESTINATION,
        HttpEndpointDestinationUpdate: {
          ...HTTP,
          S3BackupMode: "AllData",
          S3Update: S3,
        },
      },
    },
  },
  {
    title: "ElasticLoadBalancingV2 LoadBalancer",
    createSpecs: createELB,
    type: "LoadBalancer",
    id: { Name: "my-lb" },
    properties: { Name: "my-lb", IpAddressType: "ipv4" },
    dependencies: {
      subnets: toSubnets(["subnet-1", "subnet-2"]),
      securityGroups: toGroups(["sg-1"]),
    },
    changes: { IpAddressType: "dualstack" },
    newDependencies: {
      subnets: toSubnets(["subnet-1", "subnet-3"]),
      securityGroups: toGroups(["sg-2"]),
    },
    before: toLoadBalancer({
      subnets: ["subnet-2", "subnet-1"],
      groups: ["sg-1"],
    }),
    after: toLoadBalancer({
      type: "dualstack",
      subnets: ["subnet-3", "subnet-1"],
      groups: ["sg-2"],
    }),
    expected: {
      SetSecurityGroups: {
        "SecurityGroups.member.1": "sg-2",
        LoadBalancerArn: "arn:lb",
      },
      SetSubnets: {
        "Subnets.member.1": "subnet-1",
        "Subnets.member.2": "subnet-3",
        LoadBalancerArn: "arn:lb",
      },
      SetIpAddressType: {
        IpAddressType: "dualstack",
        LoadBalancerArn: "arn:lb",
      },
    },
  },
  {
    title: "ElasticLoadBalancingV2 LoadBalancer: one security group less",
    createSpecs: createELB,
    type: "LoadBalancer",
    id: { Name: "my-lb" },
    properties: { Name: "my-lb", IpAddressType: "ipv4" },
    dependencies: {
      subnets: toSubnets(["subnet-1"]),
      securityGroups: toGroups(["sg-1", "sg-2"]),
    },
    newDependencies: { securityGroups: toGroups(["sg-1"]) },
    before: toLoadBalancer({
      subnets: ["subnet-1"],
      groups: ["sg-2", "sg-1"],
    }),
    after: toLoadBalancer({ subnets: ["subnet-1"], groups: ["sg-1"] }),
    expected: {
      SetSecurityGroups: {
        "SecurityGroups.member.1": "sg-1",
        LoadBalancerArn: "arn:lb",
      },
    },
  },
  {
    title: "Redshift EventSubscription",
    createSpecs: createRedshift,
    type: "EventSubscription",
    id: { SubscriptionName: "my-sub" },
    properties: {
      SubscriptionName: "my-sub",
      SourceType: "cluster",
      SourceIds: ["a", "b"],
      Enabled: true,
    },
    dependencies: {
      snsTopic: { live: { Attributes: { TopicArn: "arn:topic" } } },
    },
    changes: { SourceIds: ["a"], Enabled: false },
    before: toSubscription({ ids: ["b", "a"], enabled: true }),
    after: toSubscription({ ids: ["a"], enabled: false }),
    expected: {
      ModifyEventSubscription: {
        SubscriptionName: "my-sub",
        SourceType: "cluster",
        "SourceIds.SourceId.1": "a",
        Enabled: "false",
        SnsTopicArn: "arn:topic",
      },
    },
  },
  {
    title: "ElastiCache GlobalReplicationGroup",
    createSpecs: createElastiCache,
    type: "GlobalReplicationGroup",
    id: { GlobalReplicationGroupId: "abcd-my-group" },
    properties: {
      GlobalReplicationGroupIdSuffix: "my-group",
      CacheNodeType: "cache.r5.large",
    },
    dependencies: {
      primaryReplicationGroup: { live: { ReplicationGroupId: "primary" } },
    },
    changes: { CacheNodeType: "cache.r5.xlarge" },
    before: toGlobalGroup("cache.r5.large"),
    after: toGlobalGroup("cache.r5.xlarge"),
    expected: {
      ModifyGlobalReplicationGroup: {
        CacheNodeType: "cache.r5.xlarge",
        GlobalReplicationGroupId: "abcd-my-group",
        ApplyImmediately: "true",
      },
    },
  },
  {
    title: "MemoryDB SubnetGroup",
    createSpecs: createMemoryDB,
    type: "SubnetGroup",
    id: { Name: "my-group" },
    properties: { Name: "my-group" },
    dependencies: { subnets: toSubnets(["subnet-1", "subnet-2"]) },
    newDependencies: { subnets: toSubnets(["subnet-1"]) },
    before: toSubnetGroup(["subnet-2", "subnet-1"]),
    after: toSubnetGroup(["subnet-1"]),
    expected: {
      UpdateSubnetGroup: {
        SubnetGroupName: "my-group",
        SubnetIds: ["subnet-1"],
      },
    },
  },
  {
    title: "DMS Endpoint",
    createSpecs: createDMS,
    type: "Endpoint",
    id: { EndpointArn: "arn:endpoint" },
    properties: {
      EndpointIdentifier: "my-endpoint",
      EndpointType: "source",
      EngineName: "mysql",
      Password: "secret",
      Port: 3306,
    },
    changes: { Port: 3307 },
    before: toEndpoint(3306),
    after: toEndpoint(3307),
    expected: {
      ModifyEndpoint: {
        EndpointArn: "arn:endpoint",
        EndpointIdentifier: "my-endpoint",
        EndpointType: "source",
        EngineName: "mysql",
        Password: "secret",
        Port: 3307,
      },
    },
  },
  {
    title: "CostExplorer CostCategory",
    createSpecs: createCostExplorer,
    type: "CostCategory",
    id: { CostCategoryArn: "arn:cost" },
    properties: {
      Name: "my-cost",
      RuleVersion: "CostCategoryExpression.v1",
      Rules: [COST_RULE],
      DefaultValue: "other",
    },
    changes: { DefaultValue: "none" },
    before: toCostCategory("other"),
    after: toCostCategory("none"),
    expected: {
      UpdateCostCategoryDefinition: {
        CostCategoryArn: "arn:cost",
        RuleVersion: "CostCategoryExpression.v1",
        Rules: [COST_RULE],
        DefaultValue: "none",
      },
    },
  },
  {
    title: "DirectConnect VirtualInterface",
    createSpecs: createDirectConnect,
    type: "VirtualInterface",
    id: { virtualInterfaceId: "dxvif-1" },
    properties: {
      virtualInterfaceName: "my-vif",
      virtualInterfaceType: "private",
      vlan: 100,
      mtu: 1500,
    },
    dependencies: { connection: { live: { connectionId: "dxcon-1" } } },
    changes: { mtu: 9001 },
    before: toInterface(1500),
    after: toInterface(9001),
    expected: {
      UpdateVirtualInterfaceAttributes: {
        virtualInterfaceId: "dxvif-1",
        mtu: 9001,
      },
    },
  },
  {
    title: "CodeCommit ApprovalRuleTemplate",
    createSpecs: createCodeCommit,
    type: "ApprovalRuleTemplate",
    id: { approvalRuleTemplateName: "my-template" },
    properties: {
      approvalRuleTemplateName: "my-template",
      approvalRuleTemplateDescription: "old",
      approvalRuleTemplateContent: RULE,
    },
    changes: {
      approvalRuleTemplateDescription: "new",
      approvalRuleTemplateContent: NEW_RULE,
    },
    before: toTemplate({ content: RULE, description: "old" }),
    after: toTemplate({ content: NEW_RULE, description: "new" }),
    expected: {
      UpdateApprovalRuleTemplateContent: {
        approvalRuleTemplateName: "my-template",
        newRuleContent: JSON.stringify(NEW_RULE),
      },
      UpdateApprovalRuleTemplateDescription: {
        approvalRuleTemplateName: "my-template",
        approvalRuleTemplateDescription: "new",
      },
    },
  },
  {
    title: "CloudWatchLogs ResourcePolicy",
    createSpecs: createCloudWatchLogs,
    type: "ResourcePolicy",
    id: { policyName: "my-policy" },
    properties: { policyName: "my-policy", policyDocument: toPolicy("Allow") },
    changes: { policyDocument: toPolicy("Deny") },
    before: toPolicies(toPolicy("Allow")),
    after: toPolicies(toPolicy("Deny")),
    expected: {
      PutResourcePolicy: {
        policyName: "my-policy",
        policyDocument: JSON.stringify(toPolicy("Deny")),
      },
    },
  },
  {
    ...MOUNT_TARGET,
    title: "EFS MountTarget: another security group",
    dependencies: toMountTargetDependencies(["sg-1", "sg-2"]),
    newDependencies: toMountTargetDependencies(["sg-1", "sg-3"]),
    after: toMountTarget(["sg-3", "sg-1"]),
    expected: {
      [`PUT ${MOUNT_TARGETS}/fsmt-1/security-groups`]: {
        SecurityGroups: ["sg-1", "sg-3"],
      },
    },
  },
  {
    ...MOUNT_TARGET,
    title: "EFS MountTarget: one security group less",
    dependencies: toMountTargetDependencies(["sg-1", "sg-2"]),
    newDependencies: toMountTargetDependencies(["sg-1"]),
    after: toMountTarget(["sg-1"]),
    expected: {
      [`PUT ${MOUNT_TARGETS}/fsmt-1/security-groups`]: {
        SecurityGroups: ["sg-1"],
      },
    },
  },
  {
    ...LAMBDA_PERMISSION,
    title: "Lambda Permission: one more",
    changes: {
      Permissions: toPermissions(["b", "c", "a"]),
    },
    after: toLambdaPolicy(toPermissions(["a", "b", "c"])),
    expected: {
      [`POST ${LAMBDA_POLICY}`]: {
        Action: "lambda:InvokeFunction",
        Principal: "sns.amazonaws.com",
        StatementId: "c",
      },
    },
  },
  {
    ...LAMBDA_PERMISSION,
    title: "Lambda Permission: one less",
    changes: { Permissions: [toPermission({ id: "a" })] },
    after: toLambdaPolicy([toPermission({ id: "a" })]),
    expected: { [`DELETE ${LAMBDA_POLICY}/b`]: {} },
  },
  {
    ...LAMBDA_PERMISSION,
    title: "Lambda Permission: a changed one is removed first",
    changes: {
      Permissions: [
        toPermission({ id: "a" }),
        toPermission({ id: "b", service: "s3" }),
      ],
    },
    after: toLambdaPolicy([
      toPermission({ id: "a" }),
      toPermission({ id: "b", service: "s3" }),
    ]),
    expected: {
      [`DELETE ${LAMBDA_POLICY}/b`]: {},
      [`POST ${LAMBDA_POLICY}`]: {
        Action: "lambda:InvokeFunction",
        Principal: "s3.amazonaws.com",
        StatementId: "b",
      },
    },
  },
  toAppStreamScenario({ enabled: false, method: "DisableUser" }),
  toAppStreamScenario({ enabled: true, method: "EnableUser" }),
  {
    title: "GlobalAccelerator CustomRoutingEndpointGroup",
    createSpecs: createGlobalAccelerator,
    type: "CustomRoutingEndpointGroup",
    id: { EndpointGroupArn: "arn:group" },
    properties: {
      EndpointGroupRegion: "us-east-1",
      DestinationConfigurations: DESTINATIONS,
      EndpointConfigurations: toEndpoints(["subnet-1", "subnet-2"]),
    },
    dependencies: { listener: { live: { ListenerArn: "arn:listener" } } },
    changes: { EndpointConfigurations: toEndpoints(["subnet-3", "subnet-1"]) },
    before: toCustomRoutingGroup(["subnet-2", "subnet-1"]),
    after: toCustomRoutingGroup(["subnet-1", "subnet-3"]),
    expected: {
      AddCustomRoutingEndpoints: {
        EndpointGroupArn: "arn:group",
        EndpointConfigurations: toEndpoints(["subnet-3"]),
      },
      RemoveCustomRoutingEndpoints: {
        EndpointGroupArn: "arn:group",
        EndpointIds: ["subnet-2"],
      },
    },
  },
];

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const toUpdates = pipe(map(({ action, input }) => [action, input]));

// The updates in the order of the calls
const assertUpdates = pipe(Object.entries, assertEqual);

describe("update operations", () => {
  SCENARIOS.forEach(({ title, expected, ...scenario }) =>
    it(title, (t) =>
      pipe({ t, ...scenario }, change, toUpdates, assertUpdates(expected))
    )
  );

  [
    {
      createSpecs: createRDS,
      type: "DBClusterSnapshot",
      name: "RDS cluster snapshot",
    },
    {
      createSpecs: createDocDB,
      type: "DBClusterSnapshot",
      name: "DocDB cluster snapshot",
    },
    {
      createSpecs: createAPIGateway,
      type: "UsagePlanKey",
      name: "API Gateway usage plan key",
    },
    {
      createSpecs: createAppRunner,
      type: "VpcConnector",
      name: "App Runner VPC connector",
    },
    {
      createSpecs: createAutoScaling,
      type: "LaunchConfiguration",
      name: "launch configuration",
    },
    {
      createSpecs: createCloudFormation,
      type: "Type",
      name: "CloudFormation type",
    },
    { createSpecs: createCloudHSMV2, type: "Hsm", name: "CloudHSM HSM" },
    {
      createSpecs: createCodeArtifact,
      type: "Domain",
      name: "CodeArtifact domain",
    },
    {
      createSpecs: createCodeDeploy,
      type: "DeploymentConfig",
      name: "CodeDeploy deployment configuration",
    },
    {
      createSpecs: createComprehend,
      type: "DocumentClassifier",
      name: "Comprehend document classifier",
    },
    {
      createSpecs: createComprehend,
      type: "EntityRecognizer",
      name: "Comprehend entity recognizer",
    },
    {
      createSpecs: createDirectConnect,
      type: "BGPPeer",
      name: "Direct Connect BGP peer",
    },
    {
      createSpecs: createDirectConnect,
      type: "ConnectionAssociation",
      name: "Direct Connect connection association",
    },
    { createSpecs: createECS, type: "Task", name: "ECS task" },
    { createSpecs: createEFS, type: "AccessPoint", name: "EFS access point" },
    {
      createSpecs: createIVS,
      type: "PlaybackKeyPair",
      name: "IVS playback key pair",
    },
    { createSpecs: createKendra, type: "Faq", name: "Kendra FAQ" },
    {
      createSpecs: createMacie2,
      type: "CustomDataIdentifier",
      name: "Macie custom data identifier",
    },
    { createSpecs: createOAM, type: "Sink", name: "OAM sink" },
    {
      createSpecs: createQuickSight,
      type: "GroupMembership",
      name: "QuickSight group membership",
    },
    {
      createSpecs: createQuickSight,
      type: "Ingestion",
      name: "QuickSight ingestion",
    },
    {
      createSpecs: createSSOAdmin,
      type: "AccountAssignment",
      name: "SSO account assignment",
    },
    { createSpecs: createSageMaker, type: "App", name: "SageMaker app" },
    {
      createSpecs: createSageMaker,
      type: "DataQualityJobDefinition",
      name: "SageMaker data quality job definition",
    },
    {
      createSpecs: createSageMaker,
      type: "EndpointConfig",
      name: "SageMaker endpoint configuration",
    },
    {
      createSpecs: createSageMaker,
      type: "FlowDefinition",
      name: "SageMaker flow definition",
    },
    { createSpecs: createSageMaker, type: "Model", name: "SageMaker model" },
    {
      createSpecs: createSageMaker,
      type: "ModelPackageGroup",
      name: "SageMaker model package group",
    },
    {
      createSpecs: createStorageGateway,
      type: "Volume",
      name: "Storage Gateway volume",
    },
    {
      createSpecs: createVpcLattice,
      type: "ServiceNetworkServiceAssociation",
      name: "VPC Lattice service association",
    },
  ].forEach(({ createSpecs, type, name }) =>
    it(`refuses to change a ${name}`, () =>
      pipe(
        { createSpecs, type },
        getSpec,
        (spec) => spec.Client({ spec, config }),
        (client) =>
          assert.throws(
            () =>
              client.update({ diff: { liveDiff: { added: { Engine: "a" } } } }),
            { message: `AWS cannot change Engine on an existing ${name}` }
          )
      ))
  );
});

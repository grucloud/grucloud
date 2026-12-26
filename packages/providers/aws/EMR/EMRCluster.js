import assert from "node:assert";
import {
  all,
  defaultsDeep,
  eq,
  get,
  identity,
  isEmpty,
  isIn,
  map,
  not,
  pick,
  pipe,
  set,
  switchCase,
  tap,
  when,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";

import { Tagger } from "./EMRCommon.js";
import { buildTags } from "../AwsCommon.js";

const isInstanceDown = pipe(
  get("Status.State"),
  isIn(["TERMINATED", "TERMINATED_WITH_ERRORS"])
);

const pickId = pipe(
  pick(["ClusterId"]),
  tap(({ ClusterId }) => {
    assert(ClusterId);
  })
);

const buildArn = () =>
  pipe(
    get("ClusterId"),
    tap((arn) => {
      assert(arn);
    })
  );

const toClusterId = pipe(
  ({ Id, ...other }) => ({ ClusterId: Id, ...other }),
  tap(({ ClusterId }) => {
    assert(ClusterId);
  })
);

const toEbsBlockDeviceConfig = all({
  VolumeSpecification: get("VolumeSpecification"),
  VolumesPerInstance: 1,
});

const toEbsConfiguration = switchCase(
  pipe(get("EbsBlockDevices"), isEmpty),
  undefined,
  all({
    EbsBlockDeviceConfigs: pipe(
      get("EbsBlockDevices"),
      map(toEbsBlockDeviceConfig)
    ),
    EbsOptimized: get("EbsOptimized"),
  })
);

// What listInstanceGroups returns => what runJobFlow wants
const toInstanceGroupConfig = pipe(
  all({
    Name: get("Name"),
    Market: get("Market"),
    BidPrice: get("BidPrice"),
    InstanceRole: get("InstanceGroupType"),
    InstanceType: get("InstanceType"),
    InstanceCount: get("RequestedInstanceCount"),
    Configurations: get("Configurations"),
    CustomAmiId: get("CustomAmiId"),
    EbsConfiguration: toEbsConfiguration,
  }),
  omitIfEmpty(["Configurations"])
);

// describeCluster does not return them, and a cluster cannot be created without them.
const assignInstanceGroups = ({ endpoint }) =>
  when(
    eq(get("InstanceCollectionType"), "INSTANCE_GROUP"),
    set(
      "Instances.InstanceGroups",
      pipe(
        pick(["ClusterId"]),
        endpoint().listInstanceGroups,
        get("InstanceGroups"),
        map(toInstanceGroupConfig)
      )
    )
  );

const decorate = ({ endpoint }) =>
  pipe(
    toClusterId,
    when(
      get("Ec2InstanceAttributes"),
      ({ Ec2InstanceAttributes, ...other }) => ({
        Instances: Ec2InstanceAttributes,
        ...other,
      })
    ),
    assignInstanceGroups({ endpoint }),
    ({ PlacementGroups, ...other }) => ({
      PlacementGroupConfigs: PlacementGroups,
      ...other,
    }),
    omitIfEmpty([
      "Instances.AdditionalMasterSecurityGroups",
      "Instances.AdditionalSlaveSecurityGroups",
      "PlacementGroupConfigs",
      "KerberosAttributes",
      "Configurations",
    ])
  );

export const EMRCluster = ({}) => ({
  type: "Cluster",
  package: "emr",
  client: "EMR",
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () => pipe(get("Name")),
  findId: () => pipe(get("ClusterId")),
  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "ValidationException",
    "InvalidRequestException",
  ],
  omitProperties: [
    "ClusterId",
    "Status",
    "Timeline",
    "ClusterArn",
    "OutpostArn",
    "NormalizedInstanceHours",
    "LogUri",
    "LogEncryptionKmsKeyId",
    "RequestedAmiVersion",
    "RunningAmiVersion",
    "ServiceRole",
    "Instances.EmrManagedMasterSecurityGroup",
    "Instances.EmrManagedSlaveSecurityGroup",
    "Instances.Ec2SubnetId",
    "Instances.ServiceAccessSecurityGroup",
    "Instances.RequestedEc2SubnetIds",
    "Instances.RequestedEc2AvailabilityZones",
  ],
  propertiesDefault: {},
  dependencies: {
    ec2KeyPair: {
      type: "KeyPair",
      group: "EC2",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("Instances.Ec2KeyName"),
          lives.getByName({
            type: "KeyPair",
            group: "EC2",
            providerName: config.providerName,
          }),
          get("id")
        ),
    },
    iamInstanceProfile: {
      type: "InstanceProfile",
      group: "IAM",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("Instances.IamInstanceProfile"),
          lives.getByName({
            type: "InstanceProfile",
            group: "IAM",
            providerName: config.providerName,
          }),
          get("id")
        ),
    },
    iamAutoScalingRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => pipe(get("AutoScalingRole")),
    },
    iamJobFlowRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => pipe(get("JobFlowRole")),
    },
    iamServiceRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => pipe(get("ServiceRole")),
    },
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("LogEncryptionKmsKeyId"),
    },
    securityGroupMaster: {
      type: "SecurityGroup",
      group: "EC2",
      dependencyId: ({ lives, config }) =>
        get("Instances.EmrManagedMasterSecurityGroup"),
    },
    securityGroupSlave: {
      type: "SecurityGroup",
      group: "EC2",
      dependencyId: ({ lives, config }) =>
        get("Instances.EmrManagedSlaveSecurityGroup"),
    },
    securityGroupServiceAccess: {
      type: "SecurityGroup",
      group: "EC2",
      dependencyId: ({ lives, config }) =>
        get("Instances.ServiceAccessSecurityGroup"),
    },
    subnet: {
      type: "Subnet",
      group: "EC2",
      dependencyId: ({ lives, config }) => get("Instances.Ec2SubnetId"),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMR.html#describeCluster-property
  getById: {
    method: "describeCluster",
    getField: "Cluster",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMR.html#listClusters-property
  getList: {
    method: "listClusters",
    getParam: "Clusters",
    filterResource: not(isInstanceDown),
    decorate: ({ getById }) => pipe(toClusterId, getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMR.html#runJobFlow-property
  create: {
    method: "runJobFlow",
    pickCreated: ({ payload }) => pipe(identity),
    isInstanceUp: pipe(eq(get("Status.State"), "RUNNING")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMR.html#modifyCluster-property
  update: {
    method: "modifyCluster",
    filterParams: ({ payload, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMR.html#terminateJobFlows-property
  destroy: {
    method: "terminateJobFlows",
    pickId: pipe(
      tap(({ ClusterId }) => {
        assert(ClusterId);
      }),
      ({ ClusterId }) => ({ JobFlowIds: [ClusterId] })
    ),
    isInstanceDown,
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
    dependencies: {
      iamAutoScalingRole,
      iamJobFlowRole,
      iamServiceRole,
      kmsKey,
      subnet,
      securityGroupMaster,
      securityGroupSlave,
      securityGroupServiceAccess,
    },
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
      }),
      when(
        () => iamServiceRole,
        defaultsDeep({
          ServiceRole: getField(iamServiceRole, "Arn"),
        })
      ),
      when(
        () => iamJobFlowRole,
        defaultsDeep({
          JobFlowRole: getField(iamJobFlowRole, "Arn"),
        })
      ),
      when(
        () => iamAutoScalingRole,
        defaultsDeep({
          AutoScalingRole: getField(iamAutoScalingRole, "Arn"),
        })
      ),
      when(
        () => kmsKey,
        defaultsDeep({
          LogEncryptionKmsKeyId: getField(kmsKey, "Arn"),
        })
      ),
      when(
        () => subnet,
        defaultsDeep({
          Instances: {
            Ec2SubnetId: getField(subnet, "SubnetId"),
          },
        })
      ),
      when(
        () => securityGroupMaster,
        defaultsDeep({
          Instances: {
            EmrManagedMasterSecurityGroup: getField(
              securityGroupMaster,
              "GroupId"
            ),
          },
        })
      ),
      when(
        () => securityGroupSlave,
        defaultsDeep({
          Instances: {
            EmrManagedSlaveSecurityGroup: getField(
              securityGroupSlave,
              "GroupId"
            ),
          },
        })
      ),
      when(
        () => securityGroupServiceAccess,
        defaultsDeep({
          Instances: {
            ServiceAccessSecurityGroup: getField(
              securityGroupServiceAccess,
              "GroupId"
            ),
          },
        })
      )
    )(),
});

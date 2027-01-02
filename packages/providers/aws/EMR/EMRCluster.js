import assert from "node:assert";
import {
  all,
  and,
  defaultsDeep,
  eq,
  get,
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
  startsWith,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";

import { Tagger } from "./EMRCommon.js";
import { buildTags } from "../AwsCommon.js";
import { clusterItems } from "./EMRClusterCost.js";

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

const isArn = startsWith("arn:");

// AWS returns the name or the ARN, the one that created the cluster
const findIamId =
  ({ type, field }) =>
  ({ lives, config }) =>
    pipe(
      get(field),
      when(
        and(Boolean, not(isArn)),
        pipe(
          lives.getByName({
            type,
            group: "IAM",
            providerName: config.providerName,
          }),
          get("id")
        )
      )
    );

// runJobFlow does not name them as describeCluster does.
const filterPayloadCreate = ({
  AutoTerminate,
  TerminationProtected,
  InstanceCollectionType,
  Instances,
  ...other
}) => ({
  ...other,
  Instances: {
    ...Instances,
    KeepJobFlowAliveWhenNoSteps: !AutoTerminate,
    TerminationProtected,
  },
});

export const EMRCluster = ({ cost }) => ({
  type: "Cluster",
  cost: cost.costOf(clusterItems(cost)),
  package: "emr",
  client: "EMR",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["AutoTerminate", "InstanceCollectionType"],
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
    "Timeline",
    "ClusterArn",
    "LogUri",
    "LogEncryptionKmsKeyId",
    "RequestedAmiVersion",
    "RunningAmiVersion",
    "ServiceRole",
    "JobFlowRole",
    "MasterPublicDnsName",
    "Instances.IamInstanceProfile",
    "Instances.EmrManagedMasterSecurityGroup",
    "Instances.EmrManagedSlaveSecurityGroup",
    "Instances.Ec2SubnetId",
    "Instances.Ec2AvailabilityZone",
    "Instances.ServiceAccessSecurityGroup",
    "Instances.RequestedEc2SubnetIds",
    "Instances.RequestedEc2AvailabilityZones",
    "SessionEnabled",
    "UnhealthyNodeReplacement",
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
      dependencyId: findIamId({
        type: "InstanceProfile",
        field: "Instances.IamInstanceProfile",
      }),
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
      dependencyId: findIamId({ type: "Role", field: "ServiceRole" }),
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
    filterPayload: filterPayloadCreate,
    pickCreated: () => all({ ClusterId: get("JobFlowId") }),
    // WAITING: it has no step to run
    isInstanceUp: pipe(get("Status.State"), isIn(["RUNNING", "WAITING"])),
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
      iamInstanceProfile,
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
        () => iamInstanceProfile,
        defaultsDeep({
          JobFlowRole: getField(iamInstanceProfile, "Arn"),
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

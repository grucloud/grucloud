import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, pipe, set } from "riocuru";
import { EMRCluster } from "../EMRCluster.js";

const CLUSTER = {
  Id: "j-1",
  Name: "my-cluster",
  InstanceCollectionType: "INSTANCE_GROUP",
  Ec2InstanceAttributes: { Ec2KeyName: "my-kp" },
};

// What AWS returns
const GROUP = {
  Id: "ig-1",
  Name: "Primary",
  Market: "ON_DEMAND",
  InstanceGroupType: "MASTER",
  InstanceType: "m5.xlarge",
  RequestedInstanceCount: 1,
  RunningInstanceCount: 1,
  Status: { State: "RUNNING" },
  Configurations: [],
  ConfigurationsVersion: 0,
  LastSuccessfullyAppliedConfigurations: [],
  EbsBlockDevices: [
    {
      Device: "/dev/sdb",
      VolumeSpecification: { VolumeType: "gp2", SizeInGB: 32 },
    },
  ],
  ShrinkPolicy: {},
};

const EBS = {
  EbsBlockDeviceConfigs: [
    {
      VolumeSpecification: { VolumeType: "gp2", SizeInGB: 32 },
      VolumesPerInstance: 1,
    },
  ],
};

const endpoint = () => ({
  listInstanceGroups: ({ ClusterId }) => ({
    InstanceGroups: { "j-1": [GROUP] }[ClusterId],
  }),
});

const decorate = (cluster) =>
  pipe(
    EMRCluster({}),
    get("getById.decorate"),
    applyTo({ endpoint }),
    applyTo(cluster),
    get("Instances"),
    // The client omits the undefined values
    JSON.stringify,
    JSON.parse
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("EMR::Cluster", () => {
  // Without them, the cluster cannot be created again
  it("reads the instance groups, as they are created", () =>
    pipe(
      CLUSTER,
      decorate,
      assertEqual({
        Ec2KeyName: "my-kp",
        InstanceGroups: [
          {
            Name: "Primary",
            Market: "ON_DEMAND",
            InstanceRole: "MASTER",
            InstanceType: "m5.xlarge",
            InstanceCount: 1,
            EbsConfiguration: EBS,
          },
        ],
      })
    ));

  it("does not read the instance groups of a cluster with fleets", () =>
    pipe(
      CLUSTER,
      set("InstanceCollectionType", "INSTANCE_FLEET"),
      decorate,
      assertEqual({ Ec2KeyName: "my-kp" })
    ));
});

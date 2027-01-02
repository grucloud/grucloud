import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { applyTo, get, noop, pick, pipe, set, tap } from "riocuru";
import { generateCode } from "../../gencodeTester.js";
import { createCost } from "../../AwsCost.js";
import { EMRCluster } from "../EMRCluster.js";

const cost = createCost();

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
    EMRCluster({ cost }),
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

const ROLE = "arn:aws:iam::123456789012:role/service-role/my-role";

const PROFILE = "arn:aws:iam::123456789012:instance-profile/my-profile";

// The name is not always the end of the ARN: only the lookup knows the ARN
const lives = {
  getByName:
    ({ type }) =>
    (name) =>
      ({
        "Role::my-role": { id: ROLE },
        "InstanceProfile::my-profile": { id: PROFILE },
      })[`${type}::${name}`],
};

const dependencyId = ({ name, live }) =>
  pipe(
    EMRCluster({ cost }),
    get(`dependencies.${name}.dependencyId`),
    applyTo({ lives, config: {} }),
    applyTo(live)
  );

const TAG_KEYS = {
  nameKey: "Name",
  managedByKey: "gc-managed-by",
  managedByValue: "grucloud",
  stageTagKey: "gc-stage",
  createdByProviderKey: "gc-created-by-provider",
  projectNameKey: "gc-project-name",
  providerName: "aws",
  namespaceKey: "gc-namespace",
};

const createConfig = (dependencies) =>
  EMRCluster({ cost }).configDefault({
    name: "my-cluster",
    properties: { Name: "my-cluster" },
    dependencies,
    config: { stage: "dev", projectName: "my-project", ...TAG_KEYS },
  });

const createPayload = (payload) =>
  pipe(EMRCluster({ cost }), get("create.filterPayload"), applyTo(payload));

const isUp = (State) =>
  pipe(
    EMRCluster({ cost }),
    get("create.isInstanceUp"),
    applyTo({ Status: { State } })
  );

const spec = {
  omitPropertiesExtra: [],
  omitPropertiesDiff: [],
  propertiesDefaultArray: [],
  ...EMRCluster({ cost }),
  group: "EMR",
  groupType: "EMR::Cluster",
};

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const generate = pipe(
  (live) => ({ spec, lives: [live] }),
  generateCode,
  readCode
);

const assertMatch = (regexp) => (code) => assert.match(code, regexp);

const assertNoMatch = (regexp) => (code) => assert.doesNotMatch(code, regexp);

describe("EMR::Cluster", () => {
  it("finds the service role from its name or its ARN", () => {
    assert.equal(
      dependencyId({
        name: "iamServiceRole",
        live: { ServiceRole: "my-role" },
      }),
      ROLE
    );
    assert.equal(
      dependencyId({ name: "iamServiceRole", live: { ServiceRole: ROLE } }),
      ROLE
    );
  });

  it("finds the instance profile from its name or its ARN", () => {
    assert.equal(
      dependencyId({
        name: "iamInstanceProfile",
        live: { Instances: { IamInstanceProfile: "my-profile" } },
      }),
      PROFILE
    );
    assert.equal(
      dependencyId({
        name: "iamInstanceProfile",
        live: { Instances: { IamInstanceProfile: PROFILE } },
      }),
      PROFILE
    );
  });

  // Without them, AWS refuses to create the cluster
  it("sends the service role and the instance profile", () =>
    pipe(
      {
        iamServiceRole: { live: { Arn: ROLE } },
        iamInstanceProfile: { live: { Arn: PROFILE } },
      },
      createConfig,
      pick(["ServiceRole", "JobFlowRole"]),
      assertEqual({ ServiceRole: ROLE, JobFlowRole: PROFILE })
    ));

  it("creates a cluster with the properties of describeCluster", () =>
    pipe(
      {
        Name: "my-cluster",
        AutoTerminate: true,
        TerminationProtected: false,
        InstanceCollectionType: "INSTANCE_GROUP",
        Instances: { Ec2KeyName: "my-kp" },
      },
      createPayload,
      assertEqual({
        Name: "my-cluster",
        Instances: {
          Ec2KeyName: "my-kp",
          KeepJobFlowAliveWhenNoSteps: false,
          TerminationProtected: false,
        },
      })
    ));

  it("gencode leaves out what AWS sets", (t) =>
    pipe(
      {
        Name: "my-cluster",
        ClusterId: "j-1",
        MasterPublicDnsName: "ec2-1-2-3-4.compute-1.amazonaws.com",
        Instances: { Ec2KeyName: "my-kp", Ec2AvailabilityZone: "us-east-1d" },
      },
      tap(() => t.mock.method(console, "log", noop)),
      generate,
      tap(assertNoMatch(/MasterPublicDnsName|Ec2AvailabilityZone/)),
      assertMatch(/Ec2KeyName: "my-kp"/)
    ));

  it("reads the id of the created cluster", () =>
    pipe(
      EMRCluster({ cost }),
      get("create.pickCreated"),
      applyTo({}),
      applyTo({ JobFlowId: "j-1", ClusterArn: "arn:cluster/j-1" }),
      assertEqual({ ClusterId: "j-1" })
    ));

  it("is up when it runs, or waits for a step", () => {
    assert.equal(isUp("RUNNING"), true);
    assert.equal(isUp("WAITING"), true);
    assert.equal(isUp("STARTING"), false);
  });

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

import assert from "node:assert";
import { describe, it } from "node:test";
import { applyTo, eq, find, get, keys, objOf, pipe } from "riocuru";
import { EC2LaunchTemplate } from "../EC2LaunchTemplate.js";
import EC2Spec from "../EC2Spec.js";

const config = {
  region: "us-east-1",
  providerName: "aws",
  nameKey: "Name",
  managedByKey: "gc-managed-by",
  managedByValue: "grucloud",
  stageTagKey: "gc-stage",
  stage: "dev",
  createdByProviderKey: "gc-created-by-provider",
  projectNameKey: "gc-project-name",
  projectName: "test",
};

const securityGroup = {
  live: { GroupId: "sg-1" },
  resource: { name: "sg" },
};

const networkInterface = {
  AssociatePublicIpAddress: true,
  DeviceIndex: 0,
  Groups: ["sg-1"],
};

const createPayload = (LaunchTemplateData) =>
  pipe(
    {
      name: "lt",
      properties: { LaunchTemplateData },
      dependencies: { securityGroups: [securityGroup] },
    },
    EC2LaunchTemplate({ spec: { type: "LaunchTemplate" }, config })
      .configDefault,
    get("LaunchTemplateData")
  );

const lives = [
  {
    type: "SecurityGroup",
    group: "EC2",
    groupType: "EC2::SecurityGroup",
    providerName: "aws",
    id: "sg-1",
    name: "sg",
  },
];

const generate = (NetworkInterface) =>
  pipe(
    EC2Spec(),
    find(eq(get("type"), "LaunchTemplate")),
    ({ filterLive }) => filterLive({ lives, providerConfig: config }),
    applyTo({
      LaunchTemplateData: { NetworkInterfaces: [NetworkInterface] },
    }),
    get("LaunchTemplateData.NetworkInterfaces[0]")
  );

const BATCH_NAME = "Batch-lt-6977d62e-e277-31b4-a884-d7ebfdfb4ea3";

const isManagedByOther = pipe(
  objOf("live"),
  ({ live }) =>
    EC2LaunchTemplate({
      spec: { type: "LaunchTemplate" },
      config,
    }).managedByOther({ lives: [], config })(live),
  Boolean
);

const assertDeepEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("EC2LaunchTemplate", () => {
  it("the security groups are set on the template", () =>
    pipe(
      { InstanceType: "t2.micro" },
      createPayload,
      get("SecurityGroupIds"),
      assertDeepEqual(["sg-1"])
    ));

  it("the security groups are not set twice with a network interface", () =>
    pipe(
      { NetworkInterfaces: [networkInterface] },
      createPayload,
      ({ SecurityGroupIds, NetworkInterfaces }) =>
        assert.deepEqual(
          { SecurityGroupIds, NetworkInterfaces },
          { SecurityGroupIds: undefined, NetworkInterfaces: [networkInterface] }
        )
    ));

  it("no subnet is generated for a network interface without subnet", () =>
    pipe(
      networkInterface,
      generate,
      keys,
      assertDeepEqual(["AssociatePublicIpAddress", "DeviceIndex", "Groups"])
    ));

  it("the template that AWS Batch creates is not ours", () =>
    pipe(
      {
        LaunchTemplateName: BATCH_NAME,
        CreatedBy:
          "arn:aws:sts::123456789012:assumed-role/BatchServiceRole/aws-batch",
      },
      isManagedByOther,
      assertDeepEqual(true)
    ));

  it("a copy of the template of AWS Batch is ours", () =>
    pipe(
      {
        LaunchTemplateName: BATCH_NAME,
        CreatedBy: "arn:aws:iam::123456789012:user/aws-batch-admin",
      },
      isManagedByOther,
      assertDeepEqual(false)
    ));
});

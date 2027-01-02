import { describe, it } from "node:test";
import { forEach } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../EKSSpec.js";
import priceLists from "../EKSPriceLists.js";

const { hour } = readPrices("EKS");
const ec2 = readPrices("EC2");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const { Volume } = ec2.month;
const instanceOf = (instance) => ec2.hour.Instance[instance] * 730;

const type = "NodeGroup";

const group = (properties) => ({
  type,
  properties: {
    instanceTypes: ["m5.large"],
    diskSize: 50,
    scalingConfig: { minSize: 1, maxSize: 6, desiredSize: 2 },
    ...properties,
  },
});

const mapping = (Ebs) => ({
  BlockDeviceMappings: [{ DeviceName: "/dev/xvda", Ebs }],
});

const GP3 = mapping({ VolumeSize: 80, VolumeType: "gp3" });

const withTemplate = ({ LaunchTemplateData, ...properties }) => ({
  type,
  properties,
  dependencies: () => ({
    launchTemplate: {
      findLive: () => undefined,
      getProperties: () => ({ LaunchTemplateData }),
    },
  }),
});

// With useResource, getProperties gives the default ones
const withExistingTemplate = (live) => ({
  type,
  dependencies: () => ({
    launchTemplate: {
      readOnly: true,
      findLive: () => live,
      getProperties: () => ({ LaunchTemplateData: { EbsOptimized: false } }),
    },
  }),
});

const assertFree = forEach((type) => assertPriced({ type, expected: [] }));

const assertUnknownInstance = forEach((properties) =>
  assertMonthly({ ...group(properties), expected: [NaN, Volume.gp2 * 100] })
);

describe("EKSPrices", () => {
  it("Cluster, with a provisioned control plane in addition", () => {
    assertPriced({
      type: "Cluster",
      properties: { name: "my-cluster" },
      expected: [hour.KubernetesCluster * 730],
    });
    assertPriced({
      type: "Cluster",
      properties: { controlPlaneScalingConfig: { tier: "standard" } },
      expected: [hour.KubernetesCluster * 730],
    });
    assertPriced({
      type: "Cluster",
      properties: { controlPlaneScalingConfig: { tier: "tier-xl" } },
      expected: [
        hour.KubernetesCluster * 730,
        hour.ControlPlane["tier-xl"] * 730,
      ],
    });
  });

  it("NodeGroup: the desired instances and their volumes", () => {
    assertPriced({
      ...group(),
      expected: [instanceOf("m5.large") * 2, Volume.gp2 * 100],
    });
  });

  it("NodeGroup without properties has the default ones of EKS", () => {
    assertPriced({
      type,
      expected: [instanceOf("t3.medium"), Volume.gp2 * 20],
    });
  });

  it("bills the nodes for 1 minute at least, and the cluster for 1 hour", () => {
    assertMinimum({
      ...group(),
      expected: [
        (ec2.hour.Instance["m5.large"] * 2) / 60,
        (Volume.gp2 * 100) / 730 / 60,
      ],
    });
    assertMinimum({ type: "Cluster", expected: [hour.KubernetesCluster] });
  });

  it("a group without nodes costs nothing", () => {
    assertPriced({
      ...group({ scalingConfig: { minSize: 0, maxSize: 1, desiredSize: 0 } }),
      expected: [],
    });
  });

  it("the launch template gives the instance and the volumes", () => {
    assertPriced({
      ...withTemplate({
        LaunchTemplateData: { InstanceType: "m5.xlarge", ...GP3 },
      }),
      expected: [instanceOf("m5.xlarge"), Volume.gp3 * 80],
    });
  });

  it("the group gives the instance when its template does not", () => {
    assertPriced({
      ...withTemplate({ LaunchTemplateData: GP3 }),
      expected: [instanceOf("t3.medium"), Volume.gp3 * 80],
    });
    assertPriced({
      ...withTemplate({
        LaunchTemplateData: GP3,
        instanceTypes: ["m5.large"],
      }),
      expected: [instanceOf("m5.large"), Volume.gp3 * 80],
    });
  });

  it("does not know the volume of an image", () => {
    assertMonthly({
      ...withTemplate({ LaunchTemplateData: { InstanceType: "m5.large" } }),
      expected: [instanceOf("m5.large"), NaN],
    });
  });

  it("only counts the EBS volumes of the template", () => {
    assertPriced({
      ...withTemplate({
        LaunchTemplateData: {
          InstanceType: "m5.large",
          BlockDeviceMappings: [
            ...GP3.BlockDeviceMappings,
            { DeviceName: "/dev/sdb", VirtualName: "ephemeral0" },
            { DeviceName: "/dev/sdc", NoDevice: "" },
          ],
        },
      }),
      expected: [instanceOf("m5.large"), Volume.gp3 * 80],
    });
    assertMonthly({
      ...withTemplate({
        LaunchTemplateData: {
          InstanceType: "m5.large",
          BlockDeviceMappings: [],
        },
      }),
      expected: [instanceOf("m5.large"), NaN],
    });
  });

  it("only knows an existing template from AWS", () => {
    assertPriced({
      ...withExistingTemplate({
        LaunchTemplateData: { InstanceType: "m5.large", ...GP3 },
      }),
      expected: [instanceOf("m5.large"), Volume.gp3 * 80],
    });
    assertMonthly({ ...withExistingTemplate(undefined), expected: [NaN, NaN] });
    assertMonthly({
      type,
      dependencies: () => ({ launchTemplate: "not-in-the-code" }),
      expected: [NaN, NaN],
    });
  });

  it("does not know the price of the spot and the Windows instances", () => {
    assertUnknownInstance([
      { capacityType: "SPOT" },
      { capacityType: "CAPACITY_BLOCK" },
      { amiType: "WINDOWS_CORE_2022_x86_64" },
    ]);
  });

  it("has free resources", () => {
    assertFree(["Addon", "FargateProfile", "IdentityProviderConfig"]);
  });

  it("does not take the extended support for the price of a cluster", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-AmazonEKS-Hours:perCluster" },
        { usage: "EU-AmazonEKS-Hours:extendedSupport", price: 2 },
        { usage: "EU-AmazonEKS-Local-Outposts-Hours:perCluster", price: 3 },
        { usage: "EU-AmazonEKS-Hours:4XL-ProvisionedTier", price: 4 },
      ],
      expected: [
        { path: ["hour", "KubernetesCluster"], price: 1 },
        { path: ["hour", "ControlPlane", "tier-4xl"], price: 4 },
      ],
    });
  });
});

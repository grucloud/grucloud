import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../EMRSpec.js";
import priceLists from "../EMRPriceLists.js";

const { hour } = readPrices("EMR");
const ec2 = readPrices("EC2");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "Cluster";

const volumes = ({ SizeInGB, VolumesPerInstance }) => ({
  EbsBlockDeviceConfigs: [
    {
      VolumeSpecification: { VolumeType: "gp2", SizeInGB },
      VolumesPerInstance,
    },
  ],
});

const primary = {
  Market: "ON_DEMAND",
  InstanceRole: "MASTER",
  InstanceType: "m5.xlarge",
  InstanceCount: 1,
  EbsConfiguration: volumes({ SizeInGB: 32, VolumesPerInstance: 2 }),
};

const core = {
  ...primary,
  InstanceRole: "CORE",
  InstanceType: "r5.2xlarge",
  InstanceCount: 3,
  EbsConfiguration: volumes({ SizeInGB: 100, VolumesPerInstance: 1 }),
};

const cluster = ({ InstanceGroups, ...others }) => ({
  ReleaseLabel: "emr-6.10.0",
  Instances: { InstanceGroups },
  ...others,
});

const feeOf = (instance) => hour.EMR[instance] * 730;
const instanceOf = (instance) => ec2.hour.Instance[instance] * 730;
const { Volume } = ec2.month;

const RELEASES = [
  { ReleaseLabel: "emr-5.36.1", root: Volume.gp2 * 10 },
  { ReleaseLabel: "emr-6.9.0", root: Volume.gp2 * 10 },
  { ReleaseLabel: "emr-6.15.0", root: Volume.gp3 * 15 },
  { ReleaseLabel: "emr-7.1.0", root: Volume.gp3 * 15 },
  {
    ReleaseLabel: "emr-7.1.0",
    EbsRootVolumeSize: 50,
    root: Volume.gp3 * 50,
  },
];

const assertFree = forEach((type) => assertPriced({ type, expected: [] }));

describe("EMRPrices", () => {
  it("Cluster: the fee, the instances and the volumes of each group", () => {
    assertPriced({
      type,
      properties: cluster({ InstanceGroups: [primary, core] }),
      expected: [
        feeOf("m5.xlarge"),
        instanceOf("m5.xlarge"),
        Volume.gp2 * 15,
        Volume.gp2 * 64,
        feeOf("r5.2xlarge") * 3,
        instanceOf("r5.2xlarge") * 3,
        Volume.gp2 * 45,
        Volume.gp2 * 300,
      ],
    });
  });

  it("the root volume depends on the release", () =>
    pipe(
      RELEASES,
      forEach(({ root, ...others }) =>
        assertPriced({
          type,
          properties: cluster({ InstanceGroups: [primary], ...others }),
          expected: [
            feeOf("m5.xlarge"),
            instanceOf("m5.xlarge"),
            root,
            Volume.gp2 * 64,
          ],
        })
      )
    ));

  it("bills 1 minute at least", () => {
    assertMinimum({
      type,
      properties: cluster({ InstanceGroups: [primary] }),
      expected: [
        hour.EMR["m5.xlarge"] / 60,
        ec2.hour.Instance["m5.xlarge"] / 60,
        (Volume.gp2 * 15) / 730 / 60,
        (Volume.gp2 * 64) / 730 / 60,
      ],
    });
  });

  it("does not know the price of a spot instance, nor the default volumes", () => {
    assertMonthly({
      type,
      properties: cluster({
        InstanceGroups: [
          { ...primary, Market: "SPOT", EbsConfiguration: undefined },
        ],
      }),
      expected: [feeOf("m5.xlarge"), NaN, Volume.gp2 * 15, NaN],
    });
  });

  it("does not know the price of a fleet", () => {
    assertMonthly({
      type,
      properties: { Instances: { InstanceFleets: [{}] } },
      expected: [NaN],
    });
  });

  it("has free resources", () => {
    assertFree([
      "BlockPublicAccessConfiguration",
      "Studio",
      "StudioSessionMapping",
    ]);
  });

  it("does not take the fee of MapR for the one of EMR", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-BoxUsage:m5.xlarge" },
        { usage: "EU-M5BoxUsage:m5.xlarge", price: 2 },
        { usage: "HunkBoxUsage:m5.xlarge", price: 3 },
      ],
      expected: [{ path: ["hour", "EMR", "m5.xlarge"], price: 1 }],
    });
  });

  it("does not count a group without instances", () => {
    assertPriced({
      type,
      properties: cluster({
        InstanceGroups: [
          primary,
          { InstanceRole: "TASK", InstanceType: "m5.xlarge", InstanceCount: 0 },
        ],
      }),
      expected: [
        feeOf("m5.xlarge"),
        instanceOf("m5.xlarge"),
        Volume.gp2 * 15,
        Volume.gp2 * 64,
      ],
    });
  });

  it("does not know the volumes of an unknown release, nor without a size", () => {
    assertMonthly({
      type,
      properties: cluster({
        ReleaseLabel: "",
        InstanceGroups: [
          { ...primary, EbsConfiguration: { EbsBlockDeviceConfigs: [{}] } },
        ],
      }),
      expected: [feeOf("m5.xlarge"), instanceOf("m5.xlarge"), NaN, NaN],
    });
  });
});

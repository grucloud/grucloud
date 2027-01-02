import { describe, it } from "node:test";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../EC2Spec.js";
import priceLists from "../EC2PriceLists.js";

const { hour, month } = readPrices("EC2");
const { assertMonthly, assertPriced, assertMinimum } =
  costAssertions(createSpecs);

describe("EC2Prices", () => {
  it("bills the instances, volumes and addresses for 1 minute at least, a NAT gateway for 1 hour", () => {
    assertMinimum({ type: "NatGateway", expected: [hour.NatGateway] });
    assertMinimum({
      type: "ElasticIpAddress",
      expected: [hour.PublicAddress / 60],
    });
    assertMinimum({
      type: "Instance",
      properties: {
        InstanceType: "m5.24xlarge",
        BlockDeviceMappings: [{ Ebs: { VolumeSize: 2000 } }],
      },
      expected: [
        hour.Instance["m5.24xlarge"] / 60,
        (month.Volume.gp2 * 2000) / 730 / 60,
      ],
    });
  });

  it("NatGateway, ElasticIpAddress and Volume", () => {
    assertPriced({ type: "NatGateway", expected: [hour.NatGateway * 730] });
    assertPriced({
      type: "ElasticIpAddress",
      expected: [hour.PublicAddress * 730],
    });
    assertPriced({
      type: "Volume",
      properties: { VolumeType: "gp3", Size: 10 },
      expected: [month.Volume.gp3 * 10],
    });
  });

  it("uses the same standalone volume defaults as deployment", () => {
    assertPriced({ type: "Volume", expected: [month.Volume.standard * 10] });
    assertPriced({
      type: "Volume",
      properties: { Size: 5 },
      expected: [month.Volume.standard * 5],
    });
  });

  it("prices compute and storage at the upper instance count", () => {
    assertPriced({
      type: "Instance",
      properties: {
        InstanceType: "t3.micro",
        MinCount: 1,
        MaxCount: 3,
        BlockDeviceMappings: [{ Ebs: { VolumeSize: 10 } }],
      },
      expected: [hour.Instance["t3.micro"] * 730 * 3, month.Volume.gp2 * 30],
    });
  });

  it("Instance with its volume", () => {
    assertPriced({
      type: "Instance",
      properties: {
        InstanceType: "t3.micro",
        BlockDeviceMappings: [{ Ebs: { VolumeSize: 20 } }],
      },
      expected: [hour.Instance["t3.micro"] * 730, month.Volume.gp2 * 20],
    });
  });

  it("does not know the size of the volume of an image", () => {
    assertMonthly({
      type: "Instance",
      properties: { InstanceType: "t3.micro" },
      expected: [hour.Instance["t3.micro"] * 730, NaN],
    });
  });

  it("does not know the price of a dedicated instance", () => {
    assertMonthly({
      type: "Instance",
      properties: {
        InstanceType: "t3.micro",
        Placement: { Tenancy: "dedicated" },
        BlockDeviceMappings: [],
      },
      expected: [NaN, NaN],
    });
  });

  it("does not count the instance stores and the disabled devices", () => {
    assertPriced({
      type: "Instance",
      properties: {
        InstanceType: "t3.micro",
        BlockDeviceMappings: [
          {
            DeviceName: "/dev/xvda",
            Ebs: { VolumeSize: 8, VolumeType: "gp3" },
          },
          { DeviceName: "/dev/sdb", VirtualName: "ephemeral0" },
          { DeviceName: "/dev/sdc", NoDevice: "" },
        ],
      },
      expected: [hour.Instance["t3.micro"] * 730, month.Volume.gp3 * 8],
    });
  });

  it("Vpc and LaunchTemplate are free", () => {
    assertPriced({ type: "Vpc", expected: [] });
    assertPriced({ type: "LaunchTemplate", expected: [] });
  });

  it("keeps the on-demand prices of Linux, in any region", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "BoxUsage:t3.micro",
          operation: "RunInstances",
          price: "0.0104000000",
        },
        { usage: "EU-BoxUsage:t3.nano", operation: "RunInstances" },
        { usage: "EUW2-BoxUsage:t3.large", operation: "RunInstances" },
        { usage: "BoxUsage:windows", operation: "RunInstances:0002" },
        {
          usage: "BoxUsage:reserved",
          operation: "RunInstances",
          term: "Reserved",
        },
        { usage: "EBS:VolumeUsage.gp3", unit: "GB-Mo", price: "0.08" },
      ],
      expected: [
        { path: ["hour", "Instance", "t3.micro"], price: 0.0104 },
        { path: ["hour", "Instance", "t3.nano"], price: 1 },
        { path: ["hour", "Instance", "t3.large"], price: 1 },
        { path: ["month", "Volume", "gp3"], price: 0.08 },
      ],
    });
  });
});

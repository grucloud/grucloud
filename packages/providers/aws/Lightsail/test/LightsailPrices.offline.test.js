import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../LightsailPriceLists.js";
import createSpecs from "../LightsailSpec.js";

const { hour, month } = readPrices("Lightsail");
const { assertMonthly, assertPriced } = costAssertions(createSpecs);

describe("LightsailPrices", () => {
  it("Instance, by its bundle", () => {
    assertPriced({
      type: "Instance",
      properties: { bundleId: "nano_2_0" },
      expected: [hour.LightsailInstance.nano * 730],
    });
    assertPriced({
      type: "Instance",
      properties: { bundleId: "2xlarge_win_ipv6_3_0" },
      expected: [hour.LightsailInstance["2xlarge_win_ipv6"] * 730],
    });
  });

  it("Database, by its bundle", () => {
    assertPriced({
      type: "Database",
      properties: { relationalDatabaseBundleId: "micro_ha_2_0" },
      expected: [hour.LightsailDatabase.micro_ha * 730],
    });
  });

  it("ContainerService, for each of its nodes", () => {
    assertPriced({
      type: "ContainerService",
      properties: { power: "nano", scale: 2 },
      expected: [hour.LightsailContainer.nano * 730 * 2],
    });
  });

  it("Bucket, Disk and LoadBalancer", () => {
    assertPriced({
      type: "Bucket",
      properties: { bundleId: "small_1_0" },
      expected: [month.LightsailBucket.small],
    });
    assertPriced({
      type: "Disk",
      properties: { sizeInGb: 8 },
      expected: [month.LightsailDisk * 8],
    });
    assertPriced({
      type: "LoadBalancer",
      expected: [hour.LightsailLoadBalancer * 730],
    });
  });

  it("does not know the price of another bundle", () => {
    assertMonthly({
      type: "Instance",
      properties: { bundleId: "c_large_3_0" },
      expected: [NaN],
    });
    assertMonthly({ type: "Instance", expected: [NaN] });
  });

  it("has free resources", () =>
    pipe(
      [
        "Certificate",
        "DiskAttachment",
        "InstancePublicPorts",
        "KeyPair",
        "LoadBalancerAttachment",
        "LoadBalancerCertificate",
        "LoadBalancerCertificateAttachment",
        "StaticIp",
        "StaticIpAttachment",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("names the sizes as the bundles do", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-BundleUsage:0.5GB_win_IPv6" },
        { usage: "EU-BundleUsage:256GB", price: 9 },
        { usage: "EU-ComputeOptimizedBundleUsage:4GB", price: 9 },
        { usage: "EU-ContainerSvcUsage:Micro-0.25CPU-1GB", price: 2 },
        { usage: "EU-ContainerSvcUsage:Micro-0.25CPU-1GB-Free", price: 0 },
      ],
      expected: [
        { path: ["hour", "LightsailInstance", "nano_win_ipv6"], price: 1 },
        { path: ["hour", "LightsailContainer", "micro"], price: 2 },
      ],
    });
  });
});

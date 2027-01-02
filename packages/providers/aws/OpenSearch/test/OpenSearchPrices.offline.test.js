import { describe, it } from "node:test";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../OpenSearchPriceLists.js";
import createSpecs from "../OpenSearchSpec.js";

const { hour, month } = readPrices("OpenSearch");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const { SearchVolume, SearchIops } = month;

const nodes = ({ type, count }) => hour.SearchInstance[type] * 730 * count;

const domain = ({ ClusterConfig, EBSOptions }) => ({
  type: "Domain",
  properties: {
    ClusterConfig: {
      InstanceType: "r6g.large.search",
      InstanceCount: 3,
      ...ClusterConfig,
    },
    EBSOptions: {
      EBSEnabled: true,
      Iops: 3000,
      VolumeSize: 100,
      VolumeType: "gp3",
      ...EBSOptions,
    },
  },
});

const data = nodes({ type: "r6g.large.search", count: 3 });

const gp3 = SearchVolume.gp3 * 300;

describe("OpenSearchPrices", () => {
  it("Domain: the data nodes and their volumes", () => {
    assertPriced({ ...domain({}), expected: [data, gp3] });
  });

  it("a single node by default", () => {
    assertPriced({
      ...domain({
        ClusterConfig: {
          InstanceType: "t3.small.search",
          InstanceCount: undefined,
        },
      }),
      expected: [
        nodes({ type: "t3.small.search", count: 1 }),
        SearchVolume.gp3 * 100,
      ],
    });
  });

  it("the master, warm and coordinator nodes, which have no volume to pay", () => {
    assertPriced({
      ...domain({
        ClusterConfig: {
          DedicatedMasterEnabled: true,
          DedicatedMasterType: "m6g.large.search",
          DedicatedMasterCount: 3,
          WarmEnabled: true,
          WarmType: "ultrawarm1.medium.search",
          WarmCount: 2,
          NodeOptions: [
            {
              NodeType: "coordinator",
              NodeConfig: { Enabled: true, Type: "r7g.large.search", Count: 2 },
            },
            { NodeType: "coordinator", NodeConfig: { Enabled: false } },
          ],
        },
      }),
      expected: [
        data,
        nodes({ type: "m6g.large.search", count: 3 }),
        nodes({ type: "ultrawarm1.medium.search", count: 2 }),
        nodes({ type: "r7g.large.search", count: 2 }),
        gp3,
      ],
    });
  });

  it("does not count the nodes which are disabled", () => {
    assertPriced({
      ...domain({
        ClusterConfig: {
          DedicatedMasterEnabled: false,
          DedicatedMasterType: "m6g.large.search",
          DedicatedMasterCount: 3,
          WarmEnabled: false,
        },
      }),
      expected: [data, gp3],
    });
  });

  it("the provisioned IOPS of io1", () => {
    assertPriced({
      ...domain({ EBSOptions: { VolumeType: "io1", Iops: 1000 } }),
      expected: [data, SearchVolume.io1 * 300, SearchIops.io1 * 3000],
    });
  });

  it("the instances with their own disks have no volume", () => {
    assertPriced({
      ...domain({
        ClusterConfig: { InstanceType: "i3.large.search" },
        EBSOptions: { EBSEnabled: false },
      }),
      expected: [nodes({ type: "i3.large.search", count: 3 })],
    });
  });

  it("does not know the price without the type of the instances", () => {
    assertMonthly({
      type: "Domain",
      properties: { DomainName: "my-domain" },
      expected: [NaN],
    });
  });

  it("has no volume without EBSOptions", () => {
    assertPriced({
      type: "Domain",
      properties: { ClusterConfig: { InstanceType: "i3.large.search" } },
      expected: [nodes({ type: "i3.large.search", count: 1 })],
    });
  });

  it("bills a partial hour as a full one", () => {
    assertMinimum({
      ...domain({}),
      expected: [hour.SearchInstance["r6g.large.search"] * 3, gp3 / 730],
    });
  });

  it("a connection to another domain is free", () => {
    assertPriced({ type: "OutboundConnection", expected: [] });
  });

  it("keeps the nodes and the volumes, without the extended support", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-ESInstance:t3.small" },
        { usage: "EU-EnhancedOSExtendedSupport:t3.small", price: 2 },
        { usage: "EU-ES:GP3-Storage", unit: "GB-Mo", price: 3 },
        { usage: "EU-ES:PIOPS-Storage", unit: "GB-Mo", price: 4 },
        { usage: "EU-ES:PIOPS", unit: "IOPS-Mo", price: 5 },
        { usage: "EU-ES:GP3-PIOPS", unit: "PIOPS-Mo", price: 6 },
        { usage: "EU-ES:Managed-Storage", unit: "GigaBytes", price: 7 },
      ],
      expected: [
        { path: ["hour", "SearchInstance", "t3.small.search"], price: 1 },
        { path: ["month", "SearchVolume", "gp3"], price: 3 },
        { path: ["month", "SearchVolume", "io1"], price: 4 },
        { path: ["month", "SearchIops", "io1"], price: 5 },
      ],
    });
  });
});

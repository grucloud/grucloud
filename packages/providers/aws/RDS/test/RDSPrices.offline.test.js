import { describe, it } from "node:test";
import { forEach } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../RdsSpec.js";
import priceLists from "../RDSPriceLists.js";

const { hour, month } = readPrices("RDS");
const { assertPriced, assertMinimum, assertMonthly } =
  costAssertions(createSpecs);

const assertFree = forEach((type) => assertPriced({ type, expected: [] }));

const serverless = {
  type: "DBInstance",
  properties: { Engine: "aurora-mysql", DBInstanceClass: "db.serverless" },
};

const clusterOf = (MinCapacity) => ({
  getProperties: () => ({
    ServerlessV2ScalingConfiguration: { MinCapacity, MaxCapacity: 16 },
  }),
});

const multiAzCluster = {
  type: "DBCluster",
  properties: {
    Engine: "postgres",
    DBClusterInstanceClass: "db.m5d.large",
    AllocatedStorage: 100,
    StorageType: "io1",
    Iops: 1000,
  },
};

describe("RDSPrices", () => {
  it("bills 10 minutes at least", () => {
    assertMinimum({
      type: "DBInstance",
      properties: {
        Engine: "postgres",
        DBInstanceClass: "db.t3.micro",
        AllocatedStorage: 200,
      },
      expected: [
        hour.Database.postgres.single["db.t3.micro"] / 6,
        (month.DatabaseStorage.single.gp2 * 200) / 730 / 6,
      ],
    });
  });

  it("DBInstance with its storage", () => {
    assertPriced({
      type: "DBInstance",
      properties: {
        Engine: "postgres",
        DBInstanceClass: "db.t3.micro",
        AllocatedStorage: 20,
        MultiAZ: true,
      },
      expected: [
        hour.Database.postgres.multi["db.t3.micro"] * 730,
        month.DatabaseStorage.multi.gp2 * 20,
      ],
    });
  });

  it("DBInstance with its provisioned IOPS", () => {
    assertPriced({
      type: "DBInstance",
      properties: {
        Engine: "mysql",
        DBInstanceClass: "db.m5.large",
        AllocatedStorage: 200,
        StorageType: "io2",
        Iops: 3000,
      },
      expected: [
        hour.Database.mysql.single["db.m5.large"] * 730,
        month.DatabaseStorage.single.io2 * 200,
        month.DatabaseIops.single.io2 * 3000,
      ],
    });
  });

  it("DBCluster: free for Aurora, with its three zones for Multi-AZ", () => {
    assertPriced({
      type: "DBCluster",
      properties: { Engine: "aurora-mysql" },
      expected: [],
    });
    assertPriced({
      ...multiAzCluster,
      expected: [
        hour.Database.postgres.cluster["db.m5d.large"] * 730,
        month.DatabaseStorage.cluster.io1 * 100,
        month.DatabaseIops.cluster.io1 * 1000,
      ],
    });
  });

  it("a serverless instance has the minimum capacity of its cluster", () => {
    assertPriced({
      ...serverless,
      dependencies: () => ({ dbCluster: clusterOf(0.5) }),
      expected: [hour.ServerlessCapacity["aurora-mysql"] * 730 * 0.5],
    });
    assertPriced({
      ...serverless,
      dependencies: () => ({ dbCluster: clusterOf(0) }),
      expected: [0],
    });
    assertMonthly({
      ...serverless,
      dependencies: () => ({ dbCluster: "not-in-the-code" }),
      expected: [NaN],
    });
    assertMonthly({ ...serverless, expected: [NaN] });
  });

  it("DBProxy for 2 vCPUs, its minimum charge", () => {
    assertPriced({ type: "DBProxy", expected: [hour.ProxyVcpu * 730 * 2] });
  });

  it("has free resources", () => {
    assertFree([
      "DBClusterEndpoint",
      "DBClusterParameterGroup",
      "DBProxyTargetGroup",
      "DBSubnetGroup",
      "EventSubscription",
      "GlobalCluster",
      "OptionGroup",
    ]);
  });

  it("does not take the price of I/O-Optimized nor of extended support", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "Aurora:ServerlessV2Usage",
          operation: "CreateDBInstance:0016",
          unit: "ACU-Hr",
        },
        {
          usage: "Aurora:ServerlessV2IOOptimizedUsage",
          operation: "CreateDBInstance:0016",
          unit: "ACU-Hr",
          price: 2,
        },
        {
          usage: "EU-RDS:GP3-PIOPS",
          operation: "CreateDBInstance:0014",
          unit: "IOPS-Mo",
          price: 3,
        },
      ],
      expected: [
        { path: ["hour", "ServerlessCapacity", "aurora-mysql"], price: 1 },
      ],
    });
  });

  it("gives the whole name of the sizes", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "USE1-InstanceUsage:db.r6g.2xl",
          operation: "CreateDBInstance:0014",
        },
        {
          usage: "Multi-AZUsage:db.r6g.xl",
          operation: "CreateDBInstance:0014",
        },
      ],
      expected: [
        {
          path: ["hour", "Database", "postgres", "single", "db.r6g.2xlarge"],
          price: 1,
        },
        {
          path: ["hour", "Database", "postgres", "multi", "db.r6g.xlarge"],
          price: 1,
        },
      ],
    });
  });
});

import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../RdsSpec.js";
import priceLists from "../RDSPriceLists.js";

const [, neptunePriceList] = priceLists;

const { hour, month } = readPrices("RDS");
const { assertPriced, assertMinimum, assertMonthly } =
  costAssertions(createSpecs);

const assertFree = forEach((type) => assertPriced({ type, expected: [] }));

const serverless = {
  type: "DBInstance",
  properties: { Engine: "aurora-mysql", DBInstanceClass: "db.serverless" },
};

const clusterOf = (MinCapacity) => ({
  findLive: () => undefined,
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

  it("Neptune has its own instances and capacity", () => {
    assertPriced({
      type: "DBInstance",
      properties: {
        Engine: "neptune",
        DBInstanceClass: "db.r5.2xlarge",
        StorageType: "aurora",
      },
      expected: [hour.Database.neptune.single["db.r5.2xlarge"] * 730],
    });
    assertPriced({
      type: "DBInstance",
      properties: { Engine: "neptune", DBInstanceClass: "db.serverless" },
      dependencies: () => ({ dbCluster: clusterOf(2.5) }),
      expected: [hour.ServerlessCapacity.neptune * 730 * 2.5],
    });
    assertMinimum({
      type: "DBInstance",
      properties: { Engine: "neptune", DBInstanceClass: "db.t3.medium" },
      expected: [hour.Database.neptune.single["db.t3.medium"]],
    });
    assertPriced({
      type: "DBCluster",
      properties: { Engine: "neptune" },
      expected: [],
    });
  });

  it("does not take the I/O-Optimized price of Neptune, nor its graphs", () => {
    assertPrices({
      priceLists: [neptunePriceList],
      lines: [
        {
          usage: "InstanceUsage:db.r5.2xl",
          operation: "CreateDBInstance:0022",
        },
        {
          usage: "InstanceUsageIOOptimized:db.r5.2xl",
          operation: "CreateDBInstance:0022",
          price: 2,
        },
        { usage: "EU-Neptune:ServerlessUsage", unit: "NCU-hr" },
        {
          usage: "Neptune:ServerlessIOOptimizedUsage",
          unit: "NCU-hr",
          price: 3,
        },
        {
          usage: "USE1-MemoryOptimizedGraphUsage:16-m-NCU",
          operation: "CreateGraph",
          price: 4,
        },
      ],
      expected: [
        {
          path: ["hour", "Database", "neptune", "single", "db.r5.2xlarge"],
          price: 1,
        },
        { path: ["hour", "ServerlessCapacity", "neptune"], price: 1 },
      ],
    });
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

  it("a Multi-AZ cluster has io1 by default", () => {
    assertPriced({
      type: "DBCluster",
      properties: { ...multiAzCluster.properties, StorageType: undefined },
      expected: [
        hour.Database.postgres.cluster["db.m5d.large"] * 730,
        month.DatabaseStorage.cluster.io1 * 100,
        month.DatabaseIops.cluster.io1 * 1000,
      ],
    });
  });

  it("a serverless instance is billed by the second", () =>
    pipe(
      ["aurora-mysql", "aurora-postgresql", "neptune"],
      forEach((Engine) =>
        assertMinimum({
          type: "DBInstance",
          properties: { Engine, DBInstanceClass: "db.serverless" },
          dependencies: () => ({ dbCluster: clusterOf(2) }),
          expected: [(hour.ServerlessCapacity[Engine] * 2) / 3600],
        })
      )
    ));

  it("reads the capacity of an existing cluster on AWS", () => {
    assertPriced({
      ...serverless,
      dependencies: () => ({
        dbCluster: {
          readOnly: true,
          findLive: clusterOf(4).getProperties,
          getProperties: () => ({}),
        },
      }),
      expected: [hour.ServerlessCapacity["aurora-mysql"] * 730 * 4],
    });
  });
});

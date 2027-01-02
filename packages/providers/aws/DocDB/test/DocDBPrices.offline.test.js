import { describe, it } from "node:test";
import { forEach } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../DocDBSpec.js";
import priceLists from "../DocDBPriceLists.js";

const { hour } = readPrices("DocDB");
const { assertMonthly, assertPriced, assertMinimum } =
  costAssertions(createSpecs);

const assertFree = forEach((type) => assertPriced({ type, expected: [] }));

describe("DocDBPrices", () => {
  it("bills 10 minutes at least", () => {
    assertMinimum({
      type: "DBInstance",
      properties: { DBInstanceClass: "db.t4g.medium" },
      expected: [hour.Instance["db.t4g.medium"] / 6],
    });
  });

  it("DBInstance", () => {
    assertPriced({
      type: "DBInstance",
      properties: { DBInstanceClass: "db.t4g.medium" },
      expected: [hour.Instance["db.t4g.medium"] * 730],
    });
    assertPriced({
      type: "DBInstance",
      properties: { DBInstanceClass: "db.r6g.2xlarge" },
      expected: [hour.Instance["db.r6g.2xlarge"] * 730],
    });
  });

  it("does not know the price of a serverless instance", () => {
    assertMonthly({
      type: "DBInstance",
      properties: { DBInstanceClass: "db.serverless" },
      expected: [NaN],
    });
  });

  it("has free resources", () => {
    assertFree([
      "DBCluster",
      "DBClusterParameterGroup",
      "DBSubnetGroup",
      "EventSubscription",
      "GlobalCluster",
    ]);
  });

  it("only keeps the standard instances", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "EU-InstanceUsage:db.r6g.2xl",
          operation: "CreateDBInstance:0023",
        },
        {
          usage: "InstanceUsageIOOptimized:db.r6g.2xl",
          operation: "CreateDBInstance:0023",
          price: 2,
        },
      ],
      expected: [{ path: ["hour", "Instance", "db.r6g.2xlarge"], price: 1 }],
    });
  });
});

import { describe, it } from "node:test";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../RdsSpec.js";
import priceLists from "../RDSPriceLists.js";

const { hour, month } = readPrices("RDS");
const { assertPriced, assertMinimum } = costAssertions(createSpecs);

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

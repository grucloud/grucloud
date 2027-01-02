import { describe, it } from "node:test";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../DocDBElasticSpec.js";
import priceLists from "../DocDBElasticPriceLists.js";

const { hour } = readPrices("DocDBElastic");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "Cluster";

const properties = { shardCount: 2, shardCapacity: 2 };

describe("DocDBElasticPrices", () => {
  it("Cluster with the two instances that a shard has by default", () => {
    assertPriced({ type, properties, expected: [hour.Vcpu * 730 * 8] });
  });

  it("Cluster with its number of instances", () => {
    assertPriced({
      type,
      properties: { shardCount: 3, shardCapacity: 4, shardInstanceCount: 1 },
      expected: [hour.Vcpu * 730 * 12],
    });
  });

  it("bills 10 minutes at least", () => {
    assertMinimum({ type, properties, expected: [(hour.Vcpu * 8) / 6] });
  });

  it("does not know the price without the number of shards", () => {
    assertMonthly({ type, expected: [NaN] });
  });

  it("only keeps the vCPUs of the elastic clusters", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "USE1-ElasticCPUUsage", unit: "vCPU-hour" },
        { usage: "USE1-ElasticStorageUsage", unit: "GB-Mo", price: 2 },
        { usage: "CPUCredits:db.t3", unit: "vCPU-Hours", price: 3 },
      ],
      expected: [{ path: ["hour", "Vcpu"], price: 1 }],
    });
  });
});

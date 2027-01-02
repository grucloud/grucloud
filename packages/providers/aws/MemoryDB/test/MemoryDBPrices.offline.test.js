import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../MemoryDBPriceLists.js";
import createSpecs from "../MemoryDBSpec.js";

const { MemoryDBNode } = readPrices("MemoryDB").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const NodeType = "db.t4g.small";

const cluster = (properties) => ({
  type: "Cluster",
  properties: { NodeType, ...properties },
});

const redis = MemoryDBNode.redis[NodeType];
const valkey = MemoryDBNode.valkey[NodeType];

// The numbers of nodes that the properties give
const COUNTS = [
  { count: 2 },
  { NumShards: 3, count: 6 },
  { NumReplicasPerShard: 0, count: 1 },
  { NumShards: 2, NumReplicasPerShard: 2, count: 6 },
];

describe("MemoryDBPrices", () => {
  it("counts the primary nodes and the replicas", () =>
    pipe(
      COUNTS,
      forEach(({ count, ...properties }) =>
        assertPriced({
          ...cluster(properties),
          expected: [redis * 730 * count],
        })
      )
    ));

  it("has other prices for Valkey", () => {
    assertPriced({
      ...cluster({ Engine: "valkey" }),
      expected: [valkey * 730 * 2],
    });
  });

  it("is supposed to be billed for 1 hour at least", () => {
    assertMinimum({ ...cluster({}), expected: [redis * 2] });
  });

  it("does not know the price of another node", () => {
    assertMonthly({ ...cluster({ NodeType: "db.x9" }), expected: [NaN] });
  });

  it("has free resources", () =>
    pipe(
      ["ACL", "ParameterGroup", "SubnetGroup", "User"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("keeps the nodes of both engines, without the snapshots", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-NodeUsage:db.r7g.large", unit: "Hrs" },
        { usage: "EU-NodeUsage:db.r7g.large:Valkey", unit: "Hrs", price: 2 },
        { usage: "EU-SnapshotUsage:Valkey", unit: "GB-Mo", price: 3 },
      ],
      expected: [
        { path: ["hour", "MemoryDBNode", "redis", "db.r7g.large"], price: 1 },
        { path: ["hour", "MemoryDBNode", "valkey", "db.r7g.large"], price: 2 },
      ],
    });
  });
});

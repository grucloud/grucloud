import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../ElastiCacheSpec.js";
import priceLists from "../ElastiCachePriceLists.js";

const { CacheNode, CacheSyncDurability } = readPrices("ElastiCache").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "ReplicationGroup";

const group = (properties) => ({
  type,
  properties: {
    Engine: "redis",
    CacheNodeType: "cache.t3.micro",
    ...properties,
  },
});

const redis = CacheNode.redis["cache.t3.micro"] * 730;

// The numbers of nodes that the properties give
const COUNTS = [
  { count: 1 },
  { NumCacheClusters: 3, count: 3 },
  { NumNodeGroups: 1, NumCacheClusters: 2, count: 2 },
  { ReplicasPerNodeGroup: 2, count: 3 },
  { NumNodeGroups: 3, ReplicasPerNodeGroup: 1, count: 6 },
  { NumNodeGroups: 3, ReplicasPerNodeGroup: 0, count: 3 },
  {
    NodeGroupConfiguration: [{ ReplicaCount: 1 }, { ReplicaCount: 0 }],
    count: 3,
  },
  { NodeGroupConfiguration: [{}, {}], ReplicasPerNodeGroup: 1, count: 4 },
  { NumNodeGroups: 3, count: NaN },
  { NodeGroupConfiguration: [{}], count: NaN },
];

const secondary = (globalReplicationGroup) => ({
  type,
  properties: { Engine: "redis", NumCacheClusters: 3 },
  dependencies: () => ({ globalReplicationGroup }),
});

const VALKEY = {
  Engine: "valkey",
  CacheNodeType: "cache.r7g.large",
  NumCacheClusters: 2,
};

const valkey = CacheNode.valkey["cache.r7g.large"] * 730 * 2;

// The one of Redis in the price list
const operation = "CreateCacheCluster:0002";

const assertFree = forEach((type) => assertPriced({ type, expected: [] }));

describe("ElastiCachePrices", () => {
  it("CacheCluster, by its engine and its number of nodes", () => {
    assertPriced({
      type: "CacheCluster",
      properties: {
        Engine: "memcached",
        CacheNodeType: "cache.m5.large",
        NumCacheNodes: 2,
      },
      expected: [CacheNode.memcached["cache.m5.large"] * 730 * 2],
    });
    assertPriced({
      type: "CacheCluster",
      properties: { Engine: "redis", CacheNodeType: "cache.t3.micro" },
      expected: [redis],
    });
  });

  it("ReplicationGroup: the primary nodes and their replicas", () =>
    pipe(
      COUNTS,
      forEach(({ count, ...properties }) =>
        assertMonthly({ ...group(properties), expected: [redis * count] })
      )
    ));

  it("ignores an empty configuration of the shards", () => {
    assertPriced({
      ...group({ NodeGroupConfiguration: [], NumCacheClusters: 2 }),
      expected: [redis * 2],
    });
  });

  it("Valkey is cheaper, and its synchronous writes are an addition", () => {
    assertPriced({ ...group(VALKEY), expected: [valkey] });
    assertPriced({
      ...group({ ...VALKEY, Durability: "default" }),
      expected: [valkey],
    });
    assertPriced({
      ...group({ ...VALKEY, Durability: "sync" }),
      expected: [
        valkey,
        CacheSyncDurability.valkey["cache.r7g.large"] * 730 * 2,
      ],
    });
  });

  it("a secondary group has the nodes of the global one", () => {
    assertPriced({
      ...secondary({
        findLive: () => undefined,
        getProperties: () => ({ CacheNodeType: "cache.m6g.large" }),
      }),
      expected: [CacheNode.redis["cache.m6g.large"] * 730 * 3],
    });
    assertMonthly({ ...secondary("not-in-the-code"), expected: [NaN] });
  });

  it("bills a partial hour as a full one", () => {
    assertMinimum({
      ...group({ NumCacheClusters: 2 }),
      expected: [CacheNode.redis["cache.t3.micro"] * 2],
    });
  });

  it("has free resources", () => {
    assertFree([
      "CacheParameterGroup",
      "CacheSubnetGroup",
      "GlobalReplicationGroup",
      "User",
      "UserGroup",
    ]);
  });

  it("keeps the nodes of each engine, without the extended support nor Outposts", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-NodeUsage:cache.t3.micro", operation },
        {
          usage: "EU-SyncDurability-NodeUsage:cache.r7g.large",
          operation: "CreateCacheCluster:Valkey",
          price: 2,
        },
        {
          usage: "EU-ExtendedSupportYr3-NodeUsage:cache.t3.micro",
          operation,
          price: 3,
        },
        {
          usage: "EU-Outpost-NodeUsage:cache.t3.micro",
          operation,
          price: 4,
        },
      ],
      expected: [
        { path: ["hour", "CacheNode", "redis", "cache.t3.micro"], price: 1 },
        {
          path: ["hour", "CacheSyncDurability", "valkey", "cache.r7g.large"],
          price: 2,
        },
      ],
    });
  });
});

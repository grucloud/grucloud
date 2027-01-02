// What the cache nodes cost: AWS bills each partial hour as a full one
// https://aws.amazon.com/elasticache/pricing
import {
  all,
  assign,
  eq,
  get,
  isNotEmpty,
  lt,
  or,
  pipe,
  sumBy,
  switchCase,
} from "riocuru";
import { dependencyProperties } from "../AwsCost.js";

const nodeItem = ({ Engine, CacheNodeType, count }) => ({
  name: "nodes",
  hour: ["CacheNode", Engine, CacheNodeType],
  quantity: count,
});

// cost: cost.costOf(cacheClusterItems)
export const cacheClusterItems = pipe(
  assign({ count: get("NumCacheNodes", 1) }),
  all([nodeItem])
);

const configuredNodes = ({
  NodeGroupConfiguration,
  ReplicasPerNodeGroup = NaN,
}) =>
  pipe(
    NodeGroupConfiguration,
    sumBy(({ ReplicaCount = ReplicasPerNodeGroup }) => 1 + ReplicaCount)
  );

// AWS does not tell how many replicas a shard has by default.
const shardNodes = ({ NumNodeGroups = 1, ReplicasPerNodeGroup = NaN }) =>
  NumNodeGroups * (1 + ReplicasPerNodeGroup);

const hasShards = or(
  get("ReplicasPerNodeGroup"),
  pipe(get("NumNodeGroups", 1), lt(1))
);

// The primary nodes and their replicas
const toNodeCount = switchCase(
  pipe(get("NodeGroupConfiguration"), isNotEmpty),
  configuredNodes,
  hasShards,
  shardNodes,
  get("NumCacheClusters", 1)
);

// The synchronous writes are billed in addition to the nodes.
const durabilityItem = ({ Engine, CacheNodeType, count }) => ({
  name: "synchronous durability",
  hour: ["CacheSyncDurability", Engine, CacheNodeType],
  quantity: count,
});

// The secondary group of a global one has the nodes of the global one.
const toGlobalNodeType = pipe(
  dependencyProperties("globalReplicationGroup"),
  get("CacheNodeType")
);

// cost: cost.costWith(replicationGroupItems)
export const replicationGroupItems = (context) =>
  pipe(
    assign({
      count: toNodeCount,
      CacheNodeType: get("CacheNodeType", toGlobalNodeType(context)),
    }),
    switchCase(
      eq(get("Durability"), "sync"),
      all([nodeItem, durabilityItem]),
      all([nodeItem])
    )
  );

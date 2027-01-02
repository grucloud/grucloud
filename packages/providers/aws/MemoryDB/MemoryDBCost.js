// What the nodes of a cluster cost
// https://aws.amazon.com/memorydb/pricing

// Each shard has a primary node and its replicas, 1 by default.
// cost: cost.costOf(clusterItems)
export const clusterItems = ({
  Engine = "redis",
  NodeType,
  NumShards = 1,
  NumReplicasPerShard = 1,
}) => [
  {
    name: "nodes",
    hour: ["MemoryDBNode", Engine, NodeType],
    quantity: NumShards * (1 + NumReplicasPerShard),
  },
];

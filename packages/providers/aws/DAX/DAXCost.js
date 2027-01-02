// What the nodes of a cluster cost: AWS bills each partial hour as a full one
// https://aws.amazon.com/dynamodb/pricing/on-demand

// cost: cost.costOf(clusterItems)
export const clusterItems = ({ NodeType, ReplicationFactor = NaN }) => [
  {
    name: "nodes",
    hour: ["DAXNode", NodeType],
    quantity: ReplicationFactor,
  },
];

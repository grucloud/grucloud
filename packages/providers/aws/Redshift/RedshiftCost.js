// What a cluster costs: its nodes
// https://aws.amazon.com/redshift/pricing
import { eq, get, or, pipe, switchCase, toLowerCase } from "riocuru";

// AWS gives "Enabled", and accepts true
const toMultiAZ = pipe(get("MultiAZ", false), String, toLowerCase);

// NumberOfNodes is for each zone.
const toZones = switchCase(
  or(eq(toMultiAZ, "true"), eq(toMultiAZ, "enabled")),
  2,
  1
);

// AWS creates 1 node without NumberOfNodes, and refuses a multi-node cluster without it.
const defaultNodes = switchCase(eq(get("ClusterType"), "multi-node"), NaN, 1);

const toNodes = (cluster) =>
  (cluster.NumberOfNodes ?? defaultNodes(cluster)) * toZones(cluster);

// Billed by the second
export const clusterItems = (cluster) => [
  {
    name: "nodes",
    hour: ["Node", cluster.NodeType],
    quantity: toNodes(cluster),
    minimumSeconds: 1,
  },
];

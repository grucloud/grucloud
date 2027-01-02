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

// A single-node cluster has no NumberOfNodes.
const toNodes = ({ NumberOfNodes = 1, ...cluster }) =>
  NumberOfNodes * toZones(cluster);

// Billed by the second
export const clusterItems = (cluster) => [
  {
    name: "nodes",
    hour: ["Node", cluster.NodeType],
    quantity: toNodes(cluster),
    minimumSeconds: 1,
  },
];

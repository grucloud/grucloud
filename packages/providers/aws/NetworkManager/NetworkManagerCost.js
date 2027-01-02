// What a Cloud WAN costs, without its traffic
// https://aws.amazon.com/cloud-wan/pricing
import { get, pipe, size } from "riocuru";

// Each region of the policy has an edge. They are priced as the ones of the region of the provider.
// cost: cost.costOf(coreNetworkItems)
export const coreNetworkItems = (coreNetwork) => [
  {
    name: "edges",
    hour: ["CloudWanEdge"],
    quantity: pipe(
      coreNetwork,
      get("PolicyDocument.core-network-configuration.edge-locations", []),
      size
    ),
  },
];

// cost: cost.costOf(attachmentItems)
export const attachmentItems = () => [
  { name: "attachment", hour: ["CloudWanAttachment"] },
];

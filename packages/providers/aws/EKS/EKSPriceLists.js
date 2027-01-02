// The prices of AWS that scripts/fetchPrices.js writes in EKSPrices.json
import { get, pipe, prepend, toLowerCase } from "riocuru";

// "AmazonEKS-Hours:XL-ProvisionedTier" => "tier-xl", as in controlPlaneScalingConfig
const toTier = pipe(
  get("usage"),
  (usage) => /:(\w+)-ProvisionedTier$/.exec(usage),
  get(1),
  toLowerCase,
  prepend("tier-")
);

export default [
  {
    offer: "AmazonEKS",
    words: /AmazonEKS-Hours:/,
    rules: [
      {
        usage: /^AmazonEKS-Hours:perCluster$/,
        toPath: () => ["hour", "KubernetesCluster"],
      },
      {
        usage: /^AmazonEKS-Hours:\w+-ProvisionedTier$/,
        toPath: (line) => ["hour", "ControlPlane", toTier(line)],
      },
    ],
  },
];

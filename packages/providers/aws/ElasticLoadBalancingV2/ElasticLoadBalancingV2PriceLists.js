// The prices of AWS that scripts/fetchPrices.js writes in ElasticLoadBalancingV2Prices.json
import { last, pipe, split, toLowerCase } from "riocuru";

export default [
  {
    offer: "AWSELB",
    words: /LoadBalancerUsage/,
    rules: [
      {
        usage: /^LoadBalancerUsage$/,
        operation: /^LoadBalancing:(Application|Gateway|Network)$/,
        toPath: ({ operation }) => [
          "hour",
          "LoadBalancer",
          pipe(operation, split(":"), last, toLowerCase),
        ],
      },
    ],
  },
];

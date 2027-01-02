// The prices of AWS that scripts/fetchPrices.js writes in EMRPrices.json
import { get, last, pipe, split } from "riocuru";

export default [
  {
    offer: "ElasticMapReduce",
    words: /BoxUsage:/,
    rules: [
      // The fee of EMR, without the price of the instance itself. "M5BoxUsage:", "HunkBoxUsage:"
      // and the like are the ones of MapR and Hunk.
      {
        usage: /^BoxUsage:/,
        toPath: pipe(get("usage"), split(":"), last, (instance) => [
          "hour",
          "EMR",
          instance,
        ]),
      },
    ],
  },
];

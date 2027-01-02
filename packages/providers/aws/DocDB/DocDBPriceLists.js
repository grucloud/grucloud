// The prices of AWS that scripts/fetchPrices.js writes in DocDBPrices.json
import { last, pipe, split } from "riocuru";
import { toInstanceClass } from "../instanceClass.js";

export default [
  {
    offer: "AmazonDocDB",
    words: /InstanceUsage:/,
    rules: [
      // "InstanceUsage:db.t4g.medium". InstanceUsageIOOptimized is for the clusters with iopt1.
      {
        usage: /^InstanceUsage:/,
        operation: /^CreateDBInstance:0023$/,
        toPath: ({ usage }) => [
          "hour",
          "Instance",
          pipe(usage, split(":"), last, toInstanceClass),
        ],
      },
    ],
  },
];

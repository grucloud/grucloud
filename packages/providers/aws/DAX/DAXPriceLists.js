// The prices of AWS that scripts/fetchPrices.js writes in DAXPrices.json
import { get, last, pipe, split } from "riocuru";

const toNodeType = pipe(get("usage"), split(":"), last);

export default [
  {
    offer: "AmazonDAX",
    words: /NodeUsage:dax/,
    rules: [
      {
        usage: /^NodeUsage:dax\./,
        toPath: (line) => ["hour", "DAXNode", toNodeType(line)],
      },
    ],
  },
];

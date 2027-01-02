// The prices of AWS that scripts/fetchPrices.js writes in MemoryDBPrices.json
import { get, pipe, split } from "riocuru";

const toNodeType = pipe(get("usage"), split(":"), get([1]));

export default [
  {
    offer: "AmazonMemoryDB",
    words: /NodeUsage:db/,
    rules: [
      {
        usage: /^NodeUsage:db\.[^:]+$/,
        toPath: (line) => ["hour", "MemoryDBNode", "redis", toNodeType(line)],
      },
      {
        usage: /^NodeUsage:db\.[^:]+:Valkey$/,
        toPath: (line) => ["hour", "MemoryDBNode", "valkey", toNodeType(line)],
      },
    ],
  },
];

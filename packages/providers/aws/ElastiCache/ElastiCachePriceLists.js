// The prices of AWS that scripts/fetchPrices.js writes in ElastiCachePrices.json
import { get, last, pipe, split } from "riocuru";

// The operation of the price list => Engine
const ENGINES = {
  "CreateCacheCluster:0001": "memcached",
  "CreateCacheCluster:0002": "redis",
  "CreateCacheCluster:Valkey": "valkey",
};

const toEngine = ({ operation }) => pipe(ENGINES, get([operation]));

const toNodeType = pipe(get("usage"), split(":"), last);

const toPathOf = (name) => (line) => [
  "hour",
  name,
  toEngine(line),
  toNodeType(line),
];

const operation = /^CreateCacheCluster:(0001|0002|Valkey)$/;

export default [
  {
    offer: "AmazonElastiCache",
    words: /NodeUsage:cache/,
    rules: [
      // The ones of the extended support and of Outposts have a prefix.
      {
        usage: /^NodeUsage:cache\./,
        operation,
        toPath: toPathOf("CacheNode"),
      },
      {
        usage: /^SyncDurability-NodeUsage:cache\./,
        operation,
        toPath: toPathOf("CacheSyncDurability"),
      },
    ],
  },
];

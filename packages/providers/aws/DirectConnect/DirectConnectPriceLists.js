// The prices of AWS that scripts/fetchPrices.js writes in DirectConnectPrices.json
// The usages start with a location, such as "165HS-PortUsage:10G": its price is the same in all of
// them.
import { get, pipe, split } from "riocuru";

// "165HS-PortUsage:10G" => "10Gbps"
const toBandwidth = pipe(
  get("usage"),
  split(":"),
  ([, port]) => port,
  split("-"),
  ([speed]) => `${speed}bps`
);

const toTier = pipe(get("usage"), split("-Tier"), ([, tier]) => tier);

export default [
  {
    offer: "AWSDirectConnect",
    words: /PortUsage|SiteLinkVifHour/,
    rules: [
      {
        usage: /-PortUsage:\d+G$/,
        toPath: (line) => ["hour", "Port", "PayAsYouGo", toBandwidth(line)],
      },
      // For each of the 2 ports
      {
        usage: /-FlatRatePortUsage:\d+G-Pair-Tier\d$/,
        toPath: (line) => [
          "hour",
          "Port",
          `PortPairFlatRateTier${toTier(line)}`,
          toBandwidth(line),
        ],
      },
      {
        usage: /-FlatRatePortUsage:\d+G-Tier\d$/,
        toPath: (line) => [
          "hour",
          "Port",
          `FlatRateTier${toTier(line)}`,
          toBandwidth(line),
        ],
      },
      { usage: /-SiteLinkVifHour$/, toPath: () => ["hour", "SiteLink"] },
    ],
  },
];

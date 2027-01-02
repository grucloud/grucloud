// The prices of AWS that scripts/fetchPrices.js writes in Route53Prices.json
import { and, eq, get, includes, pipe, switchCase } from "riocuru";

// The first 25 zones: the next ones cost less
const isFirstTier = eq(get("from"), "0");

// The first 50 health checks of AWS endpoints are free
const isFreeTier = and(isFirstTier, eq(get("usage"), "Health-Check-AWS"));

const toEndpoint = switchCase(
  pipe(get("usage"), includes("Non-AWS")),
  "Other",
  "AWS"
);

const toName = switchCase(
  pipe(get("usage"), includes("Option")),
  "HealthCheckOption",
  "HealthCheck"
);

export default [
  {
    offer: "AmazonRoute53",
    // The same prices everywhere
    region: "aws-other",
    columns: { from: "startingrange" },
    words: /HostedZone|Health-Check|Traffic-Flow/,
    rules: [
      {
        usage: /^HostedZone$/,
        toPath: switchCase(
          isFirstTier,
          () => ["month", "HostedZone"],
          undefined
        ),
      },
      {
        usage: /^Health-Check-(Option-)?(Non-)?AWS$/,
        toPath: switchCase(isFreeTier, undefined, (line) => [
          "month",
          toName(line),
          toEndpoint(line),
        ]),
      },
      {
        usage: /^Traffic-Flow-Policy-Records$/,
        toPath: () => ["month", "TrafficPolicyInstance"],
      },
    ],
  },
];

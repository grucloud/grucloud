// The prices of AWS that scripts/fetchPrices.js writes in APIGatewayPrices.json
import { get, pipe } from "riocuru";

// The names of the sizes in the price list => the ones of CacheClusterSize
const SIZES = {
  "0.5GB": "0.5",
  "1.55GB": "1.6",
  "6.05GB": "6.1",
  "13.5GB": "13.5",
  "28.4GB": "28.4",
  "58.2GB": "58.2",
  "118GB": "118",
  "237GB": "237",
};

const PREFIX = "ApiGatewayCacheUsage:";

const toSize = ({ usage }) => pipe(SIZES, get([usage.slice(PREFIX.length)]));

export default [
  {
    offer: "AmazonApiGateway",
    words: /ApiGatewayCacheUsage/,
    rules: [
      {
        usage: /^ApiGatewayCacheUsage:/,
        toPath: (line) => ["hour", "ApiGatewayCache", toSize(line)],
      },
    ],
  },
];

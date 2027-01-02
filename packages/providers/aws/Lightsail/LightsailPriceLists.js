// The prices of AWS that scripts/fetchPrices.js writes in LightsailPrices.json
import { first, get, join, pipe, split, toLowerCase } from "riocuru";

// The memory in the price list => the name in the bundles
const SIZES = {
  "0.5GB": "nano",
  "1GB": "micro",
  "2GB": "small",
  "4GB": "medium",
  "8GB": "large",
  "16GB": "xlarge",
  "32GB": "2xlarge",
  "64GB": "4xlarge",
};

const BUCKET_SIZES = { "5GB": "small", "100GB": "medium", "250GB": "large" };

const afterColon = pipe(get("usage"), split(":"), get([1]));

// "BundleUsage:0.5GB_win_IPv6" => "nano_win_ipv6", as in the bundle nano_win_ipv6_3_0
const toBundle = pipe(
  afterColon,
  split("_"),
  ([memory, ...options]) => [SIZES[memory], ...options],
  join("_"),
  toLowerCase
);

// "ContainerSvcUsage:Nano-0.25CPU-0.5GB" => "nano"
const toPower = pipe(afterColon, split("-"), first, toLowerCase);

const toBucketSize = (line) => BUCKET_SIZES[afterColon(line)];

export default [
  {
    offer: "AmazonLightsail",
    words:
      /BundleUsage:|ContainerSvcUsage:|DatabaseUsage:|DiskUsage|LoadBalancerUsage/,
    rules: [
      {
        usage: /^BundleUsage:(0\.5|1|2|4|8|16|32|64)GB/,
        toPath: (line) => ["hour", "LightsailInstance", toBundle(line)],
      },
      {
        usage: /^DatabaseUsage:/,
        toPath: (line) => ["hour", "LightsailDatabase", toBundle(line)],
      },
      {
        usage: /^ContainerSvcUsage:.*GB$/,
        toPath: (line) => ["hour", "LightsailContainer", toPower(line)],
      },
      {
        usage: /^Storage-BundleUsage:\d+GB$/,
        toPath: (line) => ["month", "LightsailBucket", toBucketSize(line)],
      },
      { usage: /^DiskUsage$/, toPath: () => ["month", "LightsailDisk"] },
      {
        usage: /^LoadBalancerUsage$/,
        toPath: () => ["hour", "LightsailLoadBalancer"],
      },
    ],
  },
];

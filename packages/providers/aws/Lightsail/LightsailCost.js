// What the resources of Lightsail cost, with the traffic of their bundles
// https://aws.amazon.com/lightsail/pricing
import { replace } from "riocuru";

// "nano_win_3_0" => "nano_win": the generation does not change the price.
const toBundle = replace(/_\d+_\d+$/, "");

const UNKNOWN = "Unknown";

// cost: cost.costOf(instanceItems)
export const instanceItems = ({ bundleId = UNKNOWN }) => [
  { name: "instance", hour: ["LightsailInstance", toBundle(bundleId)] },
];

// cost: cost.costOf(databaseItems)
export const databaseItems = ({ relationalDatabaseBundleId = UNKNOWN }) => [
  {
    name: "database",
    hour: ["LightsailDatabase", toBundle(relationalDatabaseBundleId)],
  },
];

// cost: cost.costOf(containerServiceItems)
export const containerServiceItems = ({ power = UNKNOWN, scale = NaN }) => [
  { name: "nodes", hour: ["LightsailContainer", power], quantity: scale },
];

// cost: cost.costOf(bucketItems)
export const bucketItems = ({ bundleId = UNKNOWN }) => [
  { name: "bucket", month: ["LightsailBucket", toBundle(bundleId)] },
];

// cost: cost.costOf(diskItems)
export const diskItems = ({ sizeInGb = NaN }) => [
  { name: "disk", month: ["LightsailDisk"], quantity: sizeInGb },
];

// cost: cost.costOf(loadBalancerItems)
export const loadBalancerItems = () => [
  { name: "load balancer", hour: ["LightsailLoadBalancer"] },
];

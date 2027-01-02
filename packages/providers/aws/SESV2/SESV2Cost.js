// What the dedicated addresses cost, without the emails
// https://aws.amazon.com/ses/pricing
import { eq, get, switchCase } from "riocuru";

// cost: cost.costOf(dedicatedIpItems)
export const dedicatedIpItems = () => [
  { name: "address", month: ["SesDedicatedIp"] },
];

// A standard pool only pays its addresses.
// cost: cost.costOf(dedicatedIpPoolItems)
export const dedicatedIpPoolItems = switchCase(
  eq(get("ScalingMode"), "MANAGED"),
  [{ name: "managed addresses", month: ["SesManagedIpSubscription"] }],
  []
);

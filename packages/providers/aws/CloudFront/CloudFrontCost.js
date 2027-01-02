// What the distributions cost without any traffic
// https://aws.amazon.com/cloudfront/pricing
import { eq, get, switchCase } from "riocuru";

// A certificate with its own addresses has a monthly fee, which is not in the price list.
// cost: cost.costOf(distributionItems)
export const distributionItems = switchCase(
  eq(get("ViewerCertificate.SSLSupportMethod"), "vip"),
  [{ name: "dedicated addresses", hour: ["Unknown"] }],
  []
);

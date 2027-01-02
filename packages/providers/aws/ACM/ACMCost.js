// What the certificates cost
// https://aws.amazon.com/certificate-manager/pricing
import { eq, get, switchCase } from "riocuru";

// Only the public ones to export are billed, by the number and the type of their names.
// cost: cost.costOf(certificateItems)
export const certificateItems = switchCase(
  eq(get("Options.Export"), "ENABLED"),
  [{ name: "exportable certificate", hour: ["Unknown"] }],
  []
);

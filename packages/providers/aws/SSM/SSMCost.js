// What the advanced parameters cost, without their requests
// https://aws.amazon.com/systems-manager/pricing
import { eq, get, switchCase } from "riocuru";

// The standard parameters are free.
// cost: cost.costOf(parameterItems)
export const parameterItems = switchCase(
  eq(get("Tier"), "Advanced"),
  [{ name: "advanced parameter", hour: ["SsmAdvancedParameter"] }],
  []
);

// What the advanced parameters cost, without their requests
// https://aws.amazon.com/systems-manager/pricing
import { and, eq, get, lt, or, pipe, switchCase } from "riocuru";

// In bytes
const STANDARD_SIZE = 4096;

const isBig = pipe(get("Value", ""), Buffer.byteLength, lt(STANDARD_SIZE));

// AWS chooses the tier of an intelligent one. The standard parameters are free.
const isAdvanced = or(
  eq(get("Tier"), "Advanced"),
  and(eq(get("Tier"), "Intelligent-Tiering"), or(isBig, get("Policies")))
);

// cost: cost.costOf(parameterItems)
export const parameterItems = switchCase(
  isAdvanced,
  [{ name: "advanced parameter", hour: ["SsmAdvancedParameter"] }],
  []
);

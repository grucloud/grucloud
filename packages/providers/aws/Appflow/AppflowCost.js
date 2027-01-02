// What the scheduled flows cost: the other ones wait for an event, or for the user
// https://aws.amazon.com/appflow/pricing
import { eq, get, switchCase } from "riocuru";

// AWS bills each run, and its data.
// cost: cost.costOf(flowItems)
export const flowItems = switchCase(
  eq(get("triggerConfig.triggerType"), "Scheduled"),
  [{ name: "runs", hour: ["Unknown"] }],
  []
);

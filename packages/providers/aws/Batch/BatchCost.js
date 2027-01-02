// What the compute environments cost without any job
// https://aws.amazon.com/batch/pricing
import { get, gt, switchCase } from "riocuru";

// AWS chooses the instances which always run. Fargate has no minimum.
// cost: cost.costOf(computeEnvironmentItems)
export const computeEnvironmentItems = switchCase(
  gt(get("computeResources.minvCpus", 0), 0),
  [{ name: "instances", hour: ["Unknown"] }],
  []
);

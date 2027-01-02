// What the pipelines cost: Image Builder is free, not the instances which build the images
// https://aws.amazon.com/image-builder
import { get, switchCase } from "riocuru";

// Without schedule, the user runs it.
// cost: cost.costOf(pipelineItems)
export const pipelineItems = switchCase(
  get("schedule"),
  [{ name: "builds", hour: ["Unknown"] }],
  []
);

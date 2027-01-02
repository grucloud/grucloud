// What the pipelines cost, without the minutes of their actions
// https://aws.amazon.com/codepipeline/pricing
import { eq, get, switchCase } from "riocuru";

// A V1 pipeline is free for 30 days, and in the months without any change. A V2 one only pays its actions.
// cost: cost.costOf(pipelineItems)
export const pipelineItems = switchCase(
  eq(get("pipeline.pipelineType", "V1"), "V1"),
  [{ name: "pipeline", month: ["ActivePipeline"], minimumSeconds: 0 }],
  []
);

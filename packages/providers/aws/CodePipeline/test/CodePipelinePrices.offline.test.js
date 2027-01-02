import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../CodePipelineSpec.js";

const { ActivePipeline } = readPrices("CodePipeline").month;
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

const pipeline = (pipelineType) => ({
  type: "Pipeline",
  properties: { pipeline: { pipelineType } },
});

describe("CodePipelinePrices", () => {
  it("Pipeline, when it is a V1 one", () => {
    assertPriced({ ...pipeline("V1"), expected: [ActivePipeline] });
    assertPriced({ type: "Pipeline", expected: [ActivePipeline] });
    assertPriced({ ...pipeline("V2"), expected: [] });
  });

  it("is free at first", () => {
    assertMinimum({ ...pipeline("V1"), expected: [0] });
  });

  it("has free resources", () =>
    pipe(
      ["CustomActionType", "Webhook"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

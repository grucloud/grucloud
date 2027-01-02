import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../ResilienceHubSpec.js";

const { ResilienceHubApp } = readPrices("ResilienceHub").month;
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

describe("ResilienceHubPrices", () => {
  it("App", () => {
    assertPriced({ type: "App", expected: [ResilienceHubApp] });
  });

  it("is free before its first assessment", () => {
    assertMinimum({ type: "App", expected: [0] });
  });

  it("has free resources", () =>
    pipe(
      ["ResiliencyPolicy"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

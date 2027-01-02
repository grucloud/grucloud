import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../OSISSpec.js";

const { IngestionUnit } = readPrices("OSIS").hour;
const { assertMonthly, assertPriced } = costAssertions(createSpecs);

const type = "Pipeline";

describe("OSISPrices", () => {
  it("Pipeline, for its minimum capacity", () => {
    assertPriced({
      type,
      properties: { MinUnits: 2, MaxUnits: 4 },
      expected: [IngestionUnit * 730 * 2],
    });
    assertMonthly({ type, expected: [NaN] });
  });
});

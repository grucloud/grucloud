import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../MediaConvertSpec.js";

const { MediaConvertReservedSlot } = readPrices("MediaConvert").month;
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

const queue = {
  type: "Queue",
  properties: {
    PricingPlan: "RESERVED",
    ReservationPlanSettings: { Commitment: "ONE_YEAR", ReservedSlots: 2 },
  },
};

describe("MediaConvertPrices", () => {
  it("Queue, for its reserved slots", () => {
    assertPriced({ ...queue, expected: [MediaConvertReservedSlot * 2] });
  });

  it("is reserved for one year", () => {
    assertMinimum({ ...queue, expected: [MediaConvertReservedSlot * 24] });
  });

  it("has free resources", () =>
    pipe(
      ["JobTemplate", "Preset", "Queue"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

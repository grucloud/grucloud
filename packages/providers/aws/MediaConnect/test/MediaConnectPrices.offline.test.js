import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../MediaConnectSpec.js";

const { MediaConnectFlow } = readPrices("MediaConnect").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "Flow";

describe("MediaConnectPrices", () => {
  it("Flow, by its size", () => {
    assertPriced({ type, expected: [MediaConnectFlow.MEDIUM * 730] });
    assertPriced({
      type,
      properties: { FlowSize: "LARGE" },
      expected: [MediaConnectFlow.LARGE * 730],
    });
  });

  it("does not run before it is started", () => {
    assertMinimum({ type, expected: [0] });
  });

  it("does not know the price of uncompressed video", () => {
    assertMonthly({
      type,
      properties: { MediaStreams: [{ MediaStreamId: 1 }] },
      expected: [NaN],
    });
  });
});

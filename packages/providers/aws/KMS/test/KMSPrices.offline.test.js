import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../KmsSpec.js";

const { month } = readPrices("KMS");
const { assertPriced, assertMinimum } = costAssertions(createSpecs);

describe("KMSPrices", () => {
  it("bills 1 hour at least", () => {
    assertMinimum({ type: "Key", expected: [month.Key / 730] });
  });

  it("Key", () => {
    assertPriced({
      type: "Key",
      expected: [month.Key],
    });
  });
});

import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../KmsSpec.js";

const { month } = readPrices("KMS");
const { assertPriced } = costAssertions(createSpecs);

describe("KMSPrices", () => {
  it("Key", () => {
    assertPriced({
      type: "Key",
      expected: [month.Key],
    });
  });
});

import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../SecretsManagerSpec.js";

const { month } = readPrices("SecretsManager");
const { assertPriced, assertMinimum } = costAssertions(createSpecs);

describe("SecretsManagerPrices", () => {
  it("bills 1 hour at least", () => {
    assertMinimum({ type: "Secret", expected: [month.Secret / 730] });
  });

  it("Secret", () => {
    assertPriced({
      type: "Secret",
      expected: [month.Secret],
    });
  });
});

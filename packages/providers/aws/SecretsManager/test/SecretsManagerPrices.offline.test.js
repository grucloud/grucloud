import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../SecretsManagerSpec.js";

const { month } = readPrices("SecretsManager");
const { assertPriced } = costAssertions(createSpecs);

describe("SecretsManagerPrices", () => {
  it("Secret", () => {
    assertPriced({
      type: "Secret",
      expected: [month.Secret],
    });
  });
});

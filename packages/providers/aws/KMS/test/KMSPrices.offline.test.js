import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../KmsSpec.js";

const { month } = readPrices("KMS");
const { assertPriced, assertMinimum } = costAssertions(createSpecs);

describe("KMSPrices", () => {
  it("bills 1 hour at least", () => {
    assertMinimum({ type: "Key", expected: [month.Key / 730] });
  });

  it("Key and ReplicaKey", () =>
    pipe(
      ["Key", "ReplicaKey"],
      forEach((type) => assertPriced({ type, expected: [month.Key] }))
    ));
});

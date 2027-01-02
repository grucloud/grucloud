import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../FMSSpec.js";

const { FmsPolicy } = readPrices("FMS").month;
const { assertPriced } = costAssertions(createSpecs);

describe("FMSPrices", () => {
  it("Policy", () => {
    assertPriced({ type: "Policy", expected: [FmsPolicy] });
  });

  it("has free resources", () =>
    pipe(
      ["AdminAccount", "NotificationChannel", "ProtocolsList"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

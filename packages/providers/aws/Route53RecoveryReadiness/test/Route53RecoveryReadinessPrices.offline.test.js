import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../Route53RecoveryReadinessPriceLists.js";
import createSpecs from "../Route53RecoveryReadinessSpec.js";

const { hour } = readPrices("Route53RecoveryReadiness");
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

describe("Route53RecoveryReadinessPrices", () => {
  it("has the price of a check, for 1 hour at least", () => {
    assertPriced({
      type: "ReadinessCheck",
      expected: [hour.ReadinessCheck * 730],
    });
    assertMinimum({ type: "ReadinessCheck", expected: [hour.ReadinessCheck] });
  });

  it("has free resources", () =>
    pipe(
      ["Cell", "RecoveryGroup", "ResourceSet"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("only takes its own price", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "Global-Cluster-Hours", unit: "hours" },
        { usage: "Global-ReadinessCheck-Hours", unit: "hours" },
        { usage: "Global-AmazonARCRegionSwitchPlan", unit: "Month" },
      ],
      expected: [{ path: ["hour", "ReadinessCheck"], price: 1 }],
    });
  });
});

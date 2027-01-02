import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../Route53RecoveryControlConfigPriceLists.js";
import createSpecs from "../Route53RecoveryControlConfigSpec.js";

const { hour } = readPrices("Route53RecoveryControlConfig");
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

describe("Route53RecoveryControlConfigPrices", () => {
  it("has the price of a cluster, for 1 hour at least", () => {
    assertPriced({ type: "Cluster", expected: [hour.Cluster * 730] });
    assertMinimum({ type: "Cluster", expected: [hour.Cluster] });
  });

  it("has free resources", () =>
    pipe(
      ["ControlPanel", "RoutingControl", "SafetyRule"],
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
      expected: [{ path: ["hour", "Cluster"], price: 1 }],
    });
  });
});

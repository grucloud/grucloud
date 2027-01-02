import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../SyntheticsSpec.js";

const { CanaryRun } = readPrices("Synthetics").month;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const canary = (Expression) => ({
  type: "Canary",
  properties: { Schedule: { Expression } },
});

describe("SyntheticsPrices", () => {
  it("Canary, for its runs in a month", () => {
    assertPriced({
      ...canary("rate(5 minutes)"),
      expected: [CanaryRun * 8760],
    });
    assertPriced({ ...canary("rate(1 hour)"), expected: [CanaryRun * 730] });
  });

  it("does not run before it is started", () => {
    assertMinimum({ ...canary("rate(1 hour)"), expected: [0] });
  });

  it("is free when it only runs once", () => {
    assertPriced({ ...canary("rate(0 minute)"), expected: [] });
  });

  it("does not know the price of a cron expression", () => {
    assertMonthly({ ...canary("cron(0 10 * * ? *)"), expected: [NaN] });
    assertMonthly({ type: "Canary", expected: [NaN] });
  });

  it("has free groups", () => {
    assertPriced({ type: "Group", expected: [] });
  });
});

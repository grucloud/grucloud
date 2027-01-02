import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../InternetMonitorSpec.js";

const { InternetMonitorResource } = readPrices("InternetMonitor").hour;
const { assertPriced } = costAssertions(createSpecs);

const type = "Monitor";

describe("InternetMonitorPrices", () => {
  it("Monitor, for each of its resources", () => {
    assertPriced({
      type,
      properties: { Resources: ["vpc-1", "vpc-2"] },
      expected: [InternetMonitorResource * 730 * 2],
    });
    assertPriced({ type, expected: [0] });
  });
});

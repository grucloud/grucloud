import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../GlobalAcceleratorSpec.js";

const { Accelerator } = readPrices("GlobalAccelerator").hour;
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

describe("GlobalAcceleratorPrices", () => {
  it("an accelerator, enabled or not", () => {
    assertPriced({ type: "Accelerator", expected: [Accelerator * 730] });
    assertPriced({
      type: "CustomRoutingAccelerator",
      properties: { Enabled: false },
      expected: [Accelerator * 730],
    });
  });

  it("bills a partial hour as a full one", () => {
    assertMinimum({ type: "Accelerator", expected: [Accelerator] });
  });

  it("the listeners and the endpoint groups are free", () =>
    pipe(
      [
        "CustomRoutingEndpointGroup",
        "CustomRoutingListener",
        "EndpointGroup",
        "Listener",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

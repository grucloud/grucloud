import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../SESV2Spec.js";

const { SesDedicatedIp, SesManagedIpSubscription } = readPrices("SESV2").month;
const { assertPriced } = costAssertions(createSpecs);

const type = "DedicatedIpPool";

describe("SESV2Prices", () => {
  it("DedicatedIp", () => {
    assertPriced({ type: "DedicatedIp", expected: [SesDedicatedIp] });
  });

  it("DedicatedIpPool, when AWS manages it", () => {
    assertPriced({
      type,
      properties: { ScalingMode: "MANAGED" },
      expected: [SesManagedIpSubscription],
    });
    assertPriced({
      type,
      properties: { ScalingMode: "STANDARD" },
      expected: [],
    });
  });

  it("has free resources", () =>
    pipe(
      [
        "ConfigurationSet",
        "ConfigurationSetEventDestination",
        "ContactList",
        "EmailIdentity",
        "EmailTemplate",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

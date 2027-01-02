import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../SSMSpec.js";

const { SsmAdvancedParameter } = readPrices("SSM").hour;
const { assertPriced } = costAssertions(createSpecs);

const type = "Parameter";

describe("SSMPrices", () => {
  it("Parameter, when it is an advanced one", () => {
    assertPriced({
      type,
      properties: { Tier: "Advanced" },
      expected: [SsmAdvancedParameter * 730],
    });
    assertPriced({ type, properties: { Tier: "Standard" }, expected: [] });
    assertPriced({ type, expected: [] });
  });

  it("has free resources", () =>
    pipe(
      [
        "Activation",
        "Association",
        "Document",
        "MaintenanceWindow",
        "MaintenanceWindowTarget",
        "MaintenanceWindowTask",
        "PatchBaseline",
        "ResourceDataSync",
        "ServiceSetting",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

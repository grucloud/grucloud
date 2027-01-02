import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../SSMSpec.js";

const { SsmAdvancedParameter } = readPrices("SSM").hour;
const { assertPriced } = costAssertions(createSpecs);

const type = "Parameter";

const advanced = [SsmAdvancedParameter * 730];

const INTELLIGENT = [
  { Value: "small", expected: [] },
  { Value: "a".repeat(4097), expected: advanced },
  { Policies: "[]", expected: advanced },
];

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

  it("is an advanced one when its tier is intelligent, and the standard one is not enough", () =>
    pipe(
      INTELLIGENT,
      forEach(({ expected, ...properties }) =>
        assertPriced({
          type,
          properties: { Tier: "Intelligent-Tiering", ...properties },
          expected,
        })
      )
    ));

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

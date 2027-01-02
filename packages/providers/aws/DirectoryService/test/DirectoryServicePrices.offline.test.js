import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../DirectoryServiceSpec.js";
import priceLists from "../DirectoryServicePriceLists.js";

const { MicrosoftAD, SharedMicrosoftAD, SimpleAD } =
  readPrices("DirectoryService").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "Directory";

const standard = { Edition: "Standard", Size: "Small", Type: "MicrosoftAD" };

describe("DirectoryServicePrices", () => {
  it("the 2 domain controllers of a Microsoft AD", () => {
    assertPriced({
      type,
      properties: standard,
      expected: [MicrosoftAD.Standard * 2 * 730],
    });
    assertPriced({
      type,
      properties: { Type: "MicrosoftAD" },
      expected: [MicrosoftAD.Enterprise * 2 * 730],
    });
  });

  it("a Simple AD by its size", () =>
    pipe(
      ["Small", "Large"],
      forEach((Size) =>
        assertPriced({
          type,
          properties: { Type: "SimpleAD", Size },
          expected: [SimpleAD[Size] * 730],
        })
      )
    ));

  it("a shared one, by the edition of its directory", () => {
    assertPriced({
      type: "SharedDirectory",
      dependencies: () => ({
        directory: { getProperties: () => ({ Edition: "Standard" }) },
      }),
      expected: [SharedMicrosoftAD.Standard * 730],
    });
  });

  it("does not know the edition of a directory which is not in the code", () => {
    assertMonthly({ type: "SharedDirectory", expected: [NaN] });
    assertPriced({
      type: "SharedDirectory",
      dependencies: () => ({ directory: { getProperties: () => ({}) } }),
      expected: [SharedMicrosoftAD.Enterprise * 730],
    });
  });

  it("is billed for 1 hour at least", () => {
    assertMinimum({
      type,
      properties: standard,
      expected: [MicrosoftAD.Standard * 2],
    });
  });

  it("has free trusts and forwarders", () =>
    pipe(
      ["ConditionalForwarder", "Trust"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("does not take the hybrid directories", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "Std-MicrosoftAD-DC-Usage", unit: "Hrs" },
        { usage: "Hyb-MicrosoftAD-DC-Usage", unit: "Hrs", price: 2 },
        { usage: "Std-SharedMsftAD-Usage", unit: "Hrs", price: 3 },
        { usage: "Hyb-SharedMsftAD-Usage", unit: "Hrs", price: 4 },
      ],
      expected: [
        { path: ["hour", "MicrosoftAD", "Standard"], price: 1 },
        { path: ["hour", "SharedMicrosoftAD", "Standard"], price: 3 },
      ],
    });
  });
});

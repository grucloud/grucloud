import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../WAFv2PriceLists.js";
import createSpecs from "../WAFV2Spec.js";

const { WafRule, WebAcl } = readPrices("WAFv2").month;
const { assertPriced } = costAssertions(createSpecs);

const unit = "Month";

const RULES = { Rules: [{ Name: "a" }, { Name: "b" }] };

describe("WAFv2Prices", () => {
  it("WebACL, with each of its rules", () =>
    pipe(
      ["WebACL", "WebACLCloudFront"],
      forEach((type) =>
        assertPriced({
          type,
          properties: RULES,
          expected: [WebAcl, WafRule * 2],
        })
      )
    ));

  it("RuleGroup, for its rules", () => {
    assertPriced({
      type: "RuleGroup",
      properties: RULES,
      expected: [WafRule * 2],
    });
  });

  it("has free resources", () =>
    pipe(
      ["IPSet", "LoggingConfiguration", "RegexPatternSet", "WebACLAssociation"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("does not take the prices of Shield Advanced, nor the ones of WAF Classic", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "USE1-WebACL", unit: "month", price: 9 },
        { usage: "USE1-ShieldProtected-WebACLV2", unit, price: 0 },
        { usage: "USE1-WebACLV2", unit, price: 5 },
        { usage: "USE1-RuleV2", unit },
      ],
      expected: [
        { path: ["month", "WebAcl"], price: 5 },
        { path: ["month", "WafRule"], price: 1 },
      ],
    });
  });
});

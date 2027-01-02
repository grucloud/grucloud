import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pipe } from "riocuru";
import createEC2Specs from "../EC2/EC2Spec.js";
import ec2PriceLists from "../EC2/EC2PriceLists.js";
import kmsPriceLists from "../KMS/KMSPriceLists.js";
import { toPrices } from "../scripts/prices.js";
import { assertPrices, costAssertions } from "./costAssertions.js";

const { assertMonthly } = costAssertions(createEC2Specs);

// The prices of each service are in its tests, such as EC2/test/EC2Prices.offline.test.js.
describe("AwsCost", () => {
  it("does not know the prices of a region which was not fetched", () => {
    assertMonthly({
      type: "NatGateway",
      config: { region: "mars-east-1" },
      expected: [NaN],
    });
  });

  it("rejects another unit, and a list without its columns", () => {
    assert.throws(
      () =>
        assertPrices({
          priceLists: kmsPriceLists,
          lines: [{ usage: "us-east-1-KMS-Keys" }],
        }),
      /Key is in Hrs, not by month/
    );
    assert.throws(
      () => pipe(['"SKU","Unit"'], toPrices(ec2PriceLists[0])),
      /a column is missing/
    );
  });
});

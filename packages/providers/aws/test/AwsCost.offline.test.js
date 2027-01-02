import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { first, join, pipe, tap } from "riocuru";
import createEC2Specs from "../EC2/EC2Spec.js";
import ec2PriceLists from "../EC2/EC2PriceLists.js";
import kmsPriceLists from "../KMS/KMSPriceLists.js";
import { readPrices, toPrices } from "../scripts/prices.js";
import { assertPrices, costAssertions } from "./costAssertions.js";

const { assertMonthly, assertMinimum } = costAssertions(createEC2Specs);

const usage = "BoxUsage:t3.micro";
const checkPrice = (price) =>
  assertPrices({
    priceLists: ec2PriceLists,
    lines: [{ usage, price, operation: "RunInstances" }],
    expected: [{ path: ["hour", "Instance", "t3.micro"], price: 0 }],
  });

// Without a newline at the end
const csv = pipe(
  [
    "metadata",
    '"SKU","TermType","Unit","PricePerUnit","Currency","usageType","operation"',
    '"ABC","OnDemand","Hrs","0.01","USD","BoxUsage:t3.micro","RunInstances"',
  ],
  join("\n")
);

// The prices of each service are in its tests, such as EC2/test/EC2Prices.offline.test.js.
describe("AwsCost", () => {
  it("does not know the prices of a region which was not fetched", () => {
    assertMonthly({
      type: "NatGateway",
      config: { region: "mars-east-1" },
      expected: [NaN],
    });
    assertMinimum({
      type: "NatGateway",
      config: { region: "mars-east-1" },
      expected: [NaN],
    });
  });

  it("rejects empty, invalid and negative prices but keeps zero", () => {
    assert.throws(() => checkPrice(""), /missing price/);
    assert.throws(() => checkPrice("bad"), /invalid price/);
    assert.throws(() => checkPrice("-1"), /invalid price/);
    checkPrice("0");
  });

  it("keeps the final price without a trailing newline", ({ mock }) =>
    pipe(
      ec2PriceLists,
      tap(() =>
        mock.method(
          globalThis,
          "fetch",
          () =>
            new Response(csv, {
              headers: { "content-length": String(csv.length) },
            })
        )
      ),
      first,
      readPrices({ region: "us-east-1" }),
      (prices) =>
        assert.deepEqual(prices, [
          { path: ["hour", "Instance", "t3.micro"], price: 0.01 },
        ])
    ));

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

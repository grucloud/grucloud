import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../OpenSearchServerlessSpec.js";
import priceLists from "../OpenSearchServerlessPriceLists.js";

const { Indexing, Search } = readPrices("OpenSearchServerless").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "Collection";

describe("OpenSearchServerlessPrices", () => {
  it("a collection at its minimum, with its standby replicas", () =>
    pipe(
      [{}, { standbyReplicas: "ENABLED" }],
      forEach((properties) =>
        assertPriced({
          type,
          properties,
          expected: [Indexing * 730, Search * 730],
        })
      )
    ));

  it("half of it without the standby replicas", () => {
    assertPriced({
      type,
      properties: { standbyReplicas: "DISABLED" },
      expected: [Indexing * 365, Search * 365],
    });
  });

  it("does not know the capacity of a collection group", () => {
    assertMonthly({
      type,
      properties: { collectionGroupName: "my-group" },
      expected: [NaN],
    });
  });

  it("is billed by the second", () => {
    assertMinimum({
      type,
      properties: {},
      expected: [Indexing / 3600, Search / 3600],
    });
  });

  it("has free policies", () =>
    pipe(
      ["AccessPolicy", "SecurityConfig", "SecurityPolicy"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("does not take the OCUs of the pipelines", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "USE1-IndexingOCU", unit: "OCU-hours" },
        { usage: "USE1-IngestionOCU", unit: "OCU-hours", price: 2 },
      ],
      expected: [{ path: ["hour", "Indexing"], price: 1 }],
    });
  });
});

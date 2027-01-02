import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../KeyspacesSpec.js";

const { KeyspacesReadUnit, KeyspacesWriteUnit } = readPrices("Keyspaces").hour;
const { assertMonthly, assertPriced } = costAssertions(createSpecs);

const table = (capacitySpecification) => ({
  type: "Table",
  properties: { capacitySpecification },
});

describe("KeyspacesPrices", () => {
  it("Table, for its provisioned capacity", () => {
    assertPriced({
      ...table({
        throughputMode: "PROVISIONED",
        readCapacityUnits: 10,
        writeCapacityUnits: 20,
      }),
      expected: [KeyspacesReadUnit * 730 * 10, KeyspacesWriteUnit * 730 * 20],
    });
  });

  it("is free on demand", () => {
    assertPriced({
      ...table({ throughputMode: "PAY_PER_REQUEST" }),
      expected: [],
    });
    assertPriced({ type: "Table", expected: [] });
  });

  it("does not know the price without the capacity", () => {
    assertMonthly({
      ...table({ throughputMode: "PROVISIONED" }),
      expected: [NaN, NaN],
    });
  });

  it("has free resources", () =>
    pipe(
      ["Keyspace"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

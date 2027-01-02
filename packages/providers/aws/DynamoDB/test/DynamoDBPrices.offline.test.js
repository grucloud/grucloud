import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../DynamoDBPriceLists.js";
import createSpecs from "../DynamoDBSpec.js";

const { TableReadUnit, TableWriteUnit } = readPrices("DynamoDB").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "Table";

const unit = "ReadCapacityUnit-Hrs";

const INFREQUENT = "STANDARD_INFREQUENT_ACCESS";

const capacity = ({ read, write }) => ({
  ProvisionedThroughput: { ReadCapacityUnits: read, WriteCapacityUnits: write },
});

const TABLE = capacity({ read: 5, write: 10 });

const ON_DEMAND = { BillingMode: "PAY_PER_REQUEST" };

describe("DynamoDBPrices", () => {
  it("Table, for its provisioned capacity", () => {
    assertPriced({
      type,
      properties: TABLE,
      expected: [
        TableReadUnit.STANDARD * 730 * 5,
        TableWriteUnit.STANDARD * 730 * 10,
      ],
    });
    assertMinimum({
      type,
      properties: TABLE,
      expected: [TableReadUnit.STANDARD * 5, TableWriteUnit.STANDARD * 10],
    });
  });

  it("adds the one of its indexes", () => {
    assertPriced({
      type,
      properties: {
        ...TABLE,
        GlobalSecondaryIndexes: [
          capacity({ read: 1, write: 2 }),
          capacity({ read: 3, write: 4 }),
        ],
      },
      expected: [
        TableReadUnit.STANDARD * 730 * 9,
        TableWriteUnit.STANDARD * 730 * 16,
      ],
    });
  });

  it("has other prices for the infrequent access", () => {
    assertPriced({
      type,
      properties: { ...TABLE, TableClass: INFREQUENT },
      expected: [
        TableReadUnit[INFREQUENT] * 730 * 5,
        TableWriteUnit[INFREQUENT] * 730 * 10,
      ],
    });
  });

  it("is free on demand, without requests nor data", () => {
    assertPriced({ type, properties: ON_DEMAND, expected: [] });
    assertPriced({
      type,
      properties: { ...ON_DEMAND, ...capacity({ read: 0, write: 0 }) },
      expected: [],
    });
  });

  it("does not know the price without the capacity", () => {
    assertMonthly({ type, expected: [NaN, NaN] });
  });

  it("has free resources", () =>
    pipe(
      ["KinesisStreamingDestination", "TableItem"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("does not take the free tier for the price", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-ReadCapacityUnit-Hrs", unit, price: "0.0000000000" },
        { usage: "EU-ReadCapacityUnit-Hrs", unit },
        { usage: "EU-IA-ReadCapacityUnit-Hrs", unit, price: 2 },
        {
          usage: "EU-WriteCapacityUnit-Hrs",
          unit: "WriteCapacityUnit-Hrs",
          price: 3,
        },
        {
          usage: "EU-ReplWriteCapacityUnit-Hrs",
          unit: "ReplicatedWriteCapacityUnit-Hrs",
          price: 4,
        },
      ],
      expected: [
        { path: ["hour", "TableReadUnit", "STANDARD"], price: 1 },
        { path: ["hour", "TableReadUnit", INFREQUENT], price: 2 },
        { path: ["hour", "TableWriteUnit", "STANDARD"], price: 3 },
      ],
    });
  });
});

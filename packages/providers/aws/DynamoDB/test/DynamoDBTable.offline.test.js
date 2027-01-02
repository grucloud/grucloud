import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { compareAws } from "../../AwsCommon.js";
import { assign, first, get, pipe, tap } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { DynamoDBTable } from "../DynamoDBTable.js";

const compare = compareAws({})({});

const spec = {
  omitPropertiesExtra: [],
  omitPropertiesDiff: [],
  propertiesDefaultArray: [],
  ...DynamoDBTable({ cost: createCost() }),
};

const live = {
  TableName: "myTable",
  TableStatus: "ACTIVE",
  AttributeDefinitions: [{ AttributeName: "Id", AttributeType: "S" }],
  KeySchema: [{ AttributeName: "Id", KeyType: "HASH" }],
  ProvisionedThroughput: {
    NumberOfDecreasesToday: 0,
    ReadCapacityUnits: 5,
    WriteCapacityUnits: 5,
  },
  DeletionProtectionEnabled: false,
};

const payload = {
  TableName: "myTable",
  AttributeDefinitions: live.AttributeDefinitions,
  KeySchema: live.KeySchema,
  ProvisionedThroughput: { ReadCapacityUnits: 5, WriteCapacityUnits: 5 },
  DeletionProtectionEnabled: false,
};

const config = { retryDelay: 1, retryCount: 2 };

const THROUGHPUT = { ReadCapacityUnits: 6, WriteCapacityUnits: 6 };

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// Updates a table as gc does, against a table kept in memory.
// Resolves to the parameters of the calls to updateTable.
const updateTable = (changes) =>
  pipe(
    { calls: [], tables: [live], target: { ...payload, ...changes } },
    tap(({ calls, tables, target }) =>
      pipe(
        spec,
        assign({ live, target, config, lives: {} }),
        compare,
        (diff) => ({ name: "myTable", payload: target, live, diff, config }),
        spec.update({
          endpoint: () => ({
            updateTable: tap((params) => {
              calls.push(params);
              tables.unshift({ ...first(tables), ...params });
            }),
          }),
          getById: () => () => first(tables),
        })
      )
    ),
    get("calls")
  );

describe("DynamoDB::Table", () => {
  // AWS: DeletionProtection modification must be the only operation in the request
  it("only sends the throughput when only the throughput changes", () =>
    pipe(
      { ProvisionedThroughput: THROUGHPUT },
      updateTable,
      assertEqual([{ TableName: "myTable", ProvisionedThroughput: THROUGHPUT }])
    ));

  it("changes the deletion protection in its own request", () =>
    pipe(
      { ProvisionedThroughput: THROUGHPUT, DeletionProtectionEnabled: true },
      updateTable,
      assertEqual([
        { TableName: "myTable", DeletionProtectionEnabled: true },
        { TableName: "myTable", ProvisionedThroughput: THROUGHPUT },
      ])
    ));

  it("refuses a change that it cannot make", () =>
    assert.rejects(
      () =>
        updateTable({
          KeySchema: [{ AttributeName: "Other", KeyType: "HASH" }],
        }),
      /myTable: cannot update KeySchema/
    ));
});

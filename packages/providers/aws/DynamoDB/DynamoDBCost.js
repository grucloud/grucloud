// What the provisioned capacity of a table and of its indexes costs. AWS only bills the requests and the storage of an
// on-demand table.
// https://aws.amazon.com/dynamodb/pricing/provisioned
import { eq, get, pipe, prepend, sumBy, switchCase } from "riocuru";

// The indexes have their own capacity, in addition to the one of the table.
const toUnits = (name) => (table) =>
  pipe(
    table,
    get("GlobalSecondaryIndexes", []),
    prepend(table),
    sumBy(get(["ProvisionedThroughput", name], NaN))
  );

const toReadUnits = toUnits("ReadCapacityUnits");

const toWriteUnits = toUnits("WriteCapacityUnits");

// cost: cost.costOf(tableItems)
export const tableItems = switchCase(
  eq(get("BillingMode"), "PAY_PER_REQUEST"),
  [],
  ({ TableClass = "STANDARD", ...table }) => [
    {
      name: "read units",
      hour: ["TableReadUnit", TableClass],
      quantity: toReadUnits(table),
    },
    {
      name: "write units",
      hour: ["TableWriteUnit", TableClass],
      quantity: toWriteUnits(table),
    },
  ]
);

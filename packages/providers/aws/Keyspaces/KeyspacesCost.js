// What the provisioned capacity of the tables costs
// https://aws.amazon.com/keyspaces/pricing
import { all, eq, get, pipe, switchCase } from "riocuru";

const readItem = ({ readCapacityUnits = NaN }) => ({
  name: "read capacity",
  hour: ["KeyspacesReadUnit"],
  quantity: readCapacityUnits,
});

const writeItem = ({ writeCapacityUnits = NaN }) => ({
  name: "write capacity",
  hour: ["KeyspacesWriteUnit"],
  quantity: writeCapacityUnits,
});

// On demand by default: AWS only bills the requests and the storage.
// cost: cost.costOf(tableItems)
export const tableItems = pipe(
  get("capacitySpecification", {}),
  switchCase(
    eq(get("throughputMode"), "PROVISIONED"),
    all([readItem, writeItem]),
    []
  )
);

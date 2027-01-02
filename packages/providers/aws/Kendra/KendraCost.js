// What the indexes cost, used or not, and their data sources
// https://aws.amazon.com/kendra/pricing
import { eq, filter, get, isEmpty, lt, pipe, switchCase } from "riocuru";
import { dependencyProperties } from "../AwsCost.js";

const hasUnits = pipe(get("quantity"), lt(0));

// The Developer edition has no additional unit, so no price for them.
export const indexItems = ({
  Edition = "ENTERPRISE_EDITION",
  CapacityUnits: { QueryCapacityUnits = 0, StorageCapacityUnits = 0 } = {},
}) =>
  pipe(
    [
      { name: "index", hour: [Edition, "Index"], quantity: 1 },
      {
        name: "query units",
        hour: [Edition, "Query"],
        quantity: QueryCapacityUnits,
      },
      {
        name: "storage units",
        hour: [Edition, "Storage"],
        quantity: StorageCapacityUnits,
      },
    ],
    filter(hasUnits)
  );

const SECONDS_PER_MONTH = 730 * 3600;

// Billed for the whole calendar month
const MONTHLY_FEE = [
  {
    name: "connectors",
    month: ["Connector"],
    minimumSeconds: SECONDS_PER_MONTH,
  },
];

const UNKNOWN = [{ name: "synchronizations", hour: ["Synchronization"] }];

// Without a schedule, it does not run until somebody starts it.
const basicItems = switchCase(get("Schedule"), UNKNOWN, []);

const isGenAI = eq(get("Edition"), "GEN_AI_ENTERPRISE_EDITION");

// cost: (context) => pipe(context, cost.costOf(dataSourceItems(context)))
export const dataSourceItems = (context) => (dataSource) =>
  pipe(
    context,
    dependencyProperties("index"),
    switchCase(isEmpty, UNKNOWN, isGenAI, MONTHLY_FEE, () =>
      basicItems(dataSource)
    )
  );

// What the directories cost
// https://aws.amazon.com/directoryservice/pricing
import { all, defaultsDeep, eq, get, pipe, switchCase } from "riocuru";
import { dependencyProperties } from "../AwsCost.js";

const DOMAIN_CONTROLLERS = 2;

// AWS creates an Enterprise one by default.
const microsoftItems = ({ Edition = "Enterprise" }) => [
  {
    name: "domain controllers",
    hour: ["MicrosoftAD", Edition],
    quantity: DOMAIN_CONTROLLERS,
  },
];

export const directoryItems = switchCase(
  eq(get("Type"), "MicrosoftAD"),
  microsoftItems,
  ({ Type, Size }) => [{ name: "directory", hour: [Type, Size] }]
);

const toSharedItem = ({ Edition }) => ({
  name: "shared directory",
  hour: ["SharedMicrosoftAD", Edition],
});

// cost: cost.costWith(sharedDirectoryItems)
export const sharedDirectoryItems = (context) => () =>
  pipe(
    context,
    dependencyProperties("directory"),
    defaultsDeep({ Edition: "Enterprise" }),
    all([toSharedItem])
  );

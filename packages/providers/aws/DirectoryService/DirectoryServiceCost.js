// What the directories cost
// https://aws.amazon.com/directoryservice/pricing
import { eq, get, pipe, switchCase } from "riocuru";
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

// Without the directory in the infrastructure code, its edition is not known.
const toEdition = pipe(
  dependencyProperties("directory"),
  switchCase(Boolean, get("Edition", "Enterprise"), "Unknown")
);

// cost: cost.costWith(sharedDirectoryItems)
export const sharedDirectoryItems = (context) => () => [
  { name: "shared directory", hour: ["SharedMicrosoftAD", toEdition(context)] },
];

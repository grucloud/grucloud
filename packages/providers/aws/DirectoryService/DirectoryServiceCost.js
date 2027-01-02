// What the directories cost
// https://aws.amazon.com/directoryservice/pricing
import { eq, get, switchCase } from "riocuru";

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

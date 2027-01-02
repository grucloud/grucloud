// What the users cost, without the capacity of SPICE nor the fee of Amazon Q
// https://aws.amazon.com/quicksight/pricing
import { get, pipe, replace } from "riocuru";

// An administrator has the price of an author.
const toRole = pipe(get("UserRole", "Unknown"), replace(/^ADMIN/, "AUTHOR"));

// cost: cost.costOf(userItems)
export const userItems = (user) => [
  { name: "user", month: ["QuickSightUser", toRole(user)] },
];

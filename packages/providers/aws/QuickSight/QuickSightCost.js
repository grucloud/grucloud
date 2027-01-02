// What the users cost, without the capacity of SPICE nor the fee of Amazon Q
// https://aws.amazon.com/quicksight/pricing
import { pipe, replace } from "riocuru";

// An administrator has the price of an author. AWS gives the role of a user in Role.
const toRole = pipe(
  ({ UserRole, Role = "Unknown" }) => UserRole ?? Role,
  replace(/^ADMIN/, "AUTHOR")
);

// cost: cost.costOf(userItems)
export const userItems = (user) => [
  { name: "user", month: ["QuickSightUser", toRole(user)] },
];

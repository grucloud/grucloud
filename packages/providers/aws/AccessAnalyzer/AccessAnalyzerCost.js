// What the analyzers cost
// https://aws.amazon.com/iam/access-analyzer/pricing
import { endsWith, get, or, pipe, switchCase } from "riocuru";

const endsType = (suffix) => pipe(get("type", ""), endsWith(suffix));

// The ones of the unused and the internal accesses bill each role, user or resource of the account.
// cost: cost.costOf(analyzerItems)
export const analyzerItems = switchCase(
  or(endsType("_UNUSED_ACCESS"), endsType("_INTERNAL_ACCESS")),
  [{ name: "analyses", hour: ["Unknown"] }],
  []
);

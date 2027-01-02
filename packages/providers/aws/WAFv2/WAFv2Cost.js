// What the web ACLs and their rules cost, without the requests
// https://aws.amazon.com/waf/pricing
import { get, pipe, size } from "riocuru";

const ruleItem = (properties) => ({
  name: "rules",
  month: ["WafRule"],
  quantity: pipe(properties, get("Rules", []), size),
});

// A rule group counts as one rule, and its own rules are billed with it.
// cost: cost.costOf(webAclItems)
export const webAclItems = (webAcl) => [
  { name: "web ACL", month: ["WebAcl"] },
  ruleItem(webAcl),
];

// cost: cost.costOf(ruleGroupItems)
export const ruleGroupItems = (ruleGroup) => [ruleItem(ruleGroup)];

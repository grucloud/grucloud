// What the endpoints and the domain lists cost
// https://aws.amazon.com/route53/pricing
import { get, isEmpty, pipe, size, switchCase } from "riocuru";

const countOf = (name) => pipe(get(name), switchCase(isEmpty, NaN, size));

const toAddressCount = countOf("IpAddresses");

const toDomainCount = countOf("Domains");

// cost: cost.costOf(endpointItems)
export const endpointItems = (properties) => [
  {
    name: "addresses",
    hour: ["ResolverAddress"],
    quantity: toAddressCount(properties),
  },
];

// cost: cost.costOf(domainListItems)
export const domainListItems = (properties) => [
  {
    name: "domains",
    month: ["FirewallDomain"],
    quantity: toDomainCount(properties),
  },
];

// An advanced rule is billed for each VPC that its group is associated with, which the rule does not know.
// cost: cost.costOf(firewallRuleItems)
export const firewallRuleItems = switchCase(
  get("DnsThreatProtection"),
  [{ name: "advanced rule", hour: ["AdvancedRule"] }],
  []
);

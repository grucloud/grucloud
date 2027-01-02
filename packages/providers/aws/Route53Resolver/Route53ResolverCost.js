// What the endpoints and the domain lists cost
// https://aws.amazon.com/route53/pricing
import { all, get, isEmpty, pipe, size, switchCase } from "riocuru";

const countOf = (name) => pipe(get(name), switchCase(isEmpty, NaN, size));

const toAddressCount = countOf("IpAddresses");

// AWS gives their number, not the domains themselves.
const toDomainCount = ({ Domains, DomainCount = NaN }) =>
  Domains?.length ?? DomainCount;

// cost: cost.costOf(endpointItems)
export const endpointItems = (properties) => [
  {
    name: "addresses",
    hour: ["ResolverAddress"],
    quantity: toAddressCount(properties),
  },
];

const domainItem = (properties) => ({
  name: "domains",
  month: ["FirewallDomain"],
  quantity: toDomainCount(properties),
});

// The lists that AWS manages are free.
// cost: cost.costOf(domainListItems)
export const domainListItems = switchCase(
  get("ManagedOwnerName"),
  [],
  all([domainItem])
);

// An advanced rule is billed for each VPC that its group is associated with, which the rule does not know.
// cost: cost.costOf(firewallRuleItems)
export const firewallRuleItems = switchCase(
  get("DnsThreatProtection"),
  [{ name: "advanced rule", hour: ["AdvancedRule"] }],
  []
);

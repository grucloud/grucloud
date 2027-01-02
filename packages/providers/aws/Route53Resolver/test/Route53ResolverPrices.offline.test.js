import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../Route53ResolverPriceLists.js";
import createSpecs from "../Route53ResolverSpec.js";

const { hour, month } = readPrices("Route53Resolver");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const ENDPOINT = {
  type: "Endpoint",
  properties: {
    Direction: "INBOUND",
    IpAddresses: [{ SubnetId: "subnet-a" }, { SubnetId: "subnet-b" }],
  },
};

const FREE = [
  "Config",
  "DnssecConfig",
  "FirewallConfig",
  "FirewallRule",
  "FirewallRuleGroup",
  "FirewallRuleGroupAssociation",
  "QueryLogConfig",
  "QueryLogConfigAssociation",
  "Rule",
  "RuleAssociation",
];

describe("Route53ResolverPrices", () => {
  it("Endpoint, for each of its addresses", () => {
    assertPriced({ ...ENDPOINT, expected: [hour.ResolverAddress * 730 * 2] });
    assertMinimum({ ...ENDPOINT, expected: [hour.ResolverAddress * 2] });
  });

  it("FirewallDomainList, for each of its domains", () => {
    assertPriced({
      type: "FirewallDomainList",
      properties: { Domains: ["a.com.", "b.com.", "c.com."] },
      expected: [month.FirewallDomain * 3],
    });
  });

  it("FirewallDomainList, from the number that AWS gives", () => {
    assertPriced({
      type: "FirewallDomainList",
      properties: { DomainCount: 4 },
      expected: [month.FirewallDomain * 4],
    });
    assertPriced({
      type: "FirewallDomainList",
      properties: { Domains: [] },
      expected: [0],
    });
    assertPriced({
      type: "FirewallDomainList",
      properties: { DomainCount: 4, ManagedOwnerName: "AWS" },
      expected: [],
    });
    assertMonthly({ type: "FirewallDomainList", expected: [NaN] });
  });

  it("does not know the price without the addresses, nor the one of an advanced rule", () => {
    assertMonthly({ type: "Endpoint", expected: [NaN] });
    assertMonthly({
      type: "FirewallRule",
      properties: { DnsThreatProtection: "DGA" },
      expected: [NaN],
    });
  });

  it("has free resources", () =>
    pipe(
      FREE,
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("keeps the addresses and the domains, without Outposts", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-ResolverNetworkInterface", unit: "Hours" },
        {
          usage: "EU-ResolverNetworkInterface-SecurityEnabled",
          unit: "Hours",
          price: 2,
        },
        { usage: "EU-DNS-FirewallDomainName", unit: "Mo", price: 3 },
      ],
      expected: [
        { path: ["hour", "ResolverAddress"], price: 1 },
        { path: ["month", "FirewallDomain"], price: 3 },
      ],
    });
  });
});

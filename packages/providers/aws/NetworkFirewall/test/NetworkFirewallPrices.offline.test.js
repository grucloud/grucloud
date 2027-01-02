import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../NetworkFirewallPriceLists.js";
import createSpecs from "../NetworkFirewallSpec.js";

const { endpoint, advancedInspection } =
  readPrices("NetworkFirewall").hour.Firewall;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const policy = (FirewallPolicy) => ({
  findLive: () => undefined,
  getProperties: () => ({ FirewallPolicy }),
});

const firewall = (dependencies) => ({
  type: "Firewall",
  properties: { FirewallName: "my-firewall" },
  dependencies: () => ({
    vpc: "vpc",
    subnets: ["subnet-a", "subnet-b", "subnet-c"],
    firewallPolicy: policy({}),
    ...dependencies,
  }),
});

const endpoints = endpoint * 730 * 3;

describe("NetworkFirewallPrices", () => {
  it("Firewall, in each of its subnets", () => {
    assertPriced({ ...firewall({}), expected: [endpoints] });
  });

  it("the inspection of TLS is an addition", () => {
    assertPriced({
      ...firewall({
        firewallPolicy: policy({ TLSInspectionConfigurationArn: "arn" }),
      }),
      expected: [endpoints, advancedInspection * 730 * 3],
    });
  });

  it("does not know whether a policy out of the code inspects TLS", () => {
    assertMonthly({
      ...firewall({ firewallPolicy: "not-in-the-code" }),
      expected: [endpoints, NaN],
    });
  });

  it("does not know the price without the subnets", () => {
    assertMonthly({ ...firewall({ subnets: [] }), expected: [NaN] });
  });

  it("is billed for 1 hour at least", () => {
    assertMinimum({ ...firewall({}), expected: [endpoint * 3] });
  });

  it("the policies, the rule groups and the logging are free", () =>
    pipe(
      ["LoggingConfiguration", "Policy", "RuleGroup"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("keeps the prices of the primary endpoints", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-Endpoint-Hour", unit: "Hourly" },
        {
          usage: "EU-Advanced-Inspection-Endpoint-Hour",
          unit: "Hourly",
          price: 2,
        },
        { usage: "EU-Secondary-Endpoint-Hour", unit: "Hourly", price: 3 },
        { usage: "EU-IgwFirewall-Endpoint-Hour", unit: "Hourly", price: 4 },
      ],
      expected: [
        { path: ["hour", "Firewall", "endpoint"], price: 1 },
        { path: ["hour", "Firewall", "advancedInspection"], price: 2 },
      ],
    });
  });
});

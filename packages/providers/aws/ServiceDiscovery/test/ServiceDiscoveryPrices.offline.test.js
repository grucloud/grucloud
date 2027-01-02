import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../ServiceDiscoverySpec.js";

const { ServiceDiscoveryInstance } = readPrices("ServiceDiscovery").month;
const { HostedZone } = readPrices("Route53").month;
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

describe("ServiceDiscoveryPrices", () => {
  it("Instance", () => {
    assertPriced({ type: "Instance", expected: [ServiceDiscoveryInstance] });
  });

  it("has the price of the hosted zone of a DNS namespace", () =>
    pipe(
      ["PrivateDnsNamespace", "PublicDnsNamespace"],
      forEach((type) => assertPriced({ type, expected: [HostedZone] }))
    ));

  it("does not bill a zone which is deleted at once", () => {
    assertMinimum({ type: "PrivateDnsNamespace", expected: [0] });
  });

  it("has free resources", () =>
    pipe(
      ["HttpNamespace", "Service"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

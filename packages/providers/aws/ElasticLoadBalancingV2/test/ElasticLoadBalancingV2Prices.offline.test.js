import { describe, it } from "node:test";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../ELBSpec.js";
import priceLists from "../ElasticLoadBalancingV2PriceLists.js";

const { hour } = readPrices("ElasticLoadBalancingV2");
const { assertPriced } = costAssertions(createSpecs);

describe("ElasticLoadBalancingV2Prices", () => {
  it("LoadBalancer", () => {
    assertPriced({
      type: "LoadBalancer",
      properties: { Type: "network" },
      expected: [hour.LoadBalancer.network * 730],
    });
  });

  it("does not take a trust store for a load balancer", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "TS-LoadBalancerUsage",
          operation: "LoadBalancing:Application",
        },
        { usage: "LoadBalancerUsage", operation: "LoadBalancing:Application" },
      ],
      expected: [{ path: ["hour", "LoadBalancer", "application"], price: 1 }],
    });
  });
});

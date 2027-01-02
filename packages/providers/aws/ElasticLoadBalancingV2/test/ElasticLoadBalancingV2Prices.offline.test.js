import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../ELBSpec.js";
import priceLists from "../ElasticLoadBalancingV2PriceLists.js";

const { hour } = readPrices("ElasticLoadBalancingV2");
const { assertPriced, assertMinimum } = costAssertions(createSpecs);

describe("ElasticLoadBalancingV2Prices", () => {
  it("bills 1 hour at least", () => {
    assertMinimum({
      type: "LoadBalancer",
      expected: [hour.LoadBalancer.application],
    });
  });

  it("LoadBalancer", () => {
    assertPriced({
      type: "LoadBalancer",
      properties: { Type: "network" },
      expected: [hour.LoadBalancer.network * 730],
    });
  });

  it("has free resources", () =>
    pipe(
      ["Listener", "Rule", "TargetGroup", "TargetGroupAttachments"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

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

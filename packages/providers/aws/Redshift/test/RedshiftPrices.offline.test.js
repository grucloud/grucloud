import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../RedshiftPriceLists.js";
import createSpecs from "../RedshiftSpec.js";

const { hour } = readPrices("Redshift");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const XLPLUS = hour.Node["ra3.xlplus"];

const cluster = (properties) => ({
  type: "Cluster",
  properties: { NodeType: "ra3.xlplus", ...properties },
});

describe("RedshiftPrices", () => {
  it("a cluster by its nodes", () => {
    assertPriced({
      ...cluster({ NumberOfNodes: 2 }),
      expected: [XLPLUS * 730 * 2],
    });
    assertPriced({
      ...cluster({ ClusterType: "single-node" }),
      expected: [XLPLUS * 730],
    });
  });

  it("has the nodes in 2 zones with MultiAZ", () => {
    pipe(
      [true, "Enabled"],
      forEach((MultiAZ) =>
        assertPriced({
          ...cluster({ NumberOfNodes: 2, MultiAZ }),
          expected: [XLPLUS * 730 * 4],
        })
      )
    );
    pipe(
      [false, "Disabled"],
      forEach((MultiAZ) =>
        assertPriced({
          ...cluster({ NumberOfNodes: 2, MultiAZ }),
          expected: [XLPLUS * 730 * 2],
        })
      )
    );
  });

  it("is billed by the second", () => {
    assertMinimum({
      ...cluster({ NumberOfNodes: 2 }),
      expected: [(XLPLUS * 2) / 3600],
    });
  });

  it("does not know the nodes that a multi-node cluster misses", () => {
    assertMonthly({
      ...cluster({ ClusterType: "multi-node" }),
      expected: [NaN],
    });
  });

  it("does not know another type of node", () => {
    assertMonthly({
      ...cluster({ NodeType: "ra9.huge" }),
      expected: [NaN],
    });
  });

  it("has free resources", () =>
    pipe(
      [
        "ClusterParameterGroup",
        "ClusterSubnetGroup",
        "EndpointAuthorization",
        "EventSubscription",
        "Partner",
        "ScheduledAction",
        "UsageLimit",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("only takes the prices of the nodes", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "Node:ra3.large", operation: "RunComputeNode:0001" },
        { usage: "CS:ra3.large", unit: "seconds", price: 2 },
        { usage: "RMS:ra3.large", unit: "GB-Mo", price: 3 },
        {
          usage: "Node:ra3.large",
          operation: "RunComputeNode:0001",
          term: "Reserved",
          price: 4,
        },
      ],
      expected: [{ path: ["hour", "Node", "ra3.large"], price: 1 }],
    });
  });
});

import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../DAXPriceLists.js";
import createSpecs from "../DAXSpec.js";

const { DAXNode } = readPrices("DAX").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const NodeType = "dax.t2.small";

const CLUSTER = {
  type: "Cluster",
  properties: { NodeType, ReplicationFactor: 3 },
};

describe("DAXPrices", () => {
  it("Cluster, for each of its nodes", () => {
    assertPriced({ ...CLUSTER, expected: [DAXNode[NodeType] * 730 * 3] });
  });

  it("bills a partial hour as a full one", () => {
    assertMinimum({ ...CLUSTER, expected: [DAXNode[NodeType] * 3] });
  });

  it("does not know the price without the number of nodes", () => {
    assertMonthly({
      type: "Cluster",
      properties: { NodeType },
      expected: [NaN],
    });
  });

  it("has free resources", () =>
    pipe(
      ["ParameterGroup", "SubnetGroup"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("keeps the nodes", () => {
    assertPrices({
      priceLists,
      lines: [{ usage: "EU-NodeUsage:dax.r7i.large", unit: "Hrs" }],
      expected: [{ path: ["hour", "DAXNode", "dax.r7i.large"], price: 1 }],
    });
  });
});

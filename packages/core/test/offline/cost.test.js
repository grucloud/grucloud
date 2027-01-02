import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pipe } from "riocuru";
import { toCosts } from "../../cost.js";

describe("cost", () => {
  it("sorts the resources: paid, free and unknown", () =>
    pipe(
      [
        { resource: "a", cost: [{ name: "instance", monthly: 1 }] },
        {
          resource: "b",
          cost: [
            { name: "instance", monthly: 2 },
            { name: "address", monthly: 3 },
            { name: "volume", monthly: NaN },
          ],
        },
        { resource: "c", cost: [] },
        { resource: "d" },
        { resource: "e", cost: [{ name: "instance", monthly: NaN }] },
      ],
      toCosts,
      (costs) =>
        assert.deepEqual(costs, {
          paid: [
            { resource: "a", monthly: 1, missing: [] },
            { resource: "b", monthly: 5, missing: ["volume"] },
          ],
          free: ["c"],
          unknown: ["d", "e"],
          total: 6,
        })
    ));
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pipe } from "riocuru";
import { toCosts } from "../../cost.js";

describe("cost", () => {
  it("sorts the resources: paid, free and unknown", () =>
    pipe(
      [
        {
          resource: "a",
          cost: [{ name: "instance", monthly: 1, minimum: 0.1 }],
        },
        {
          resource: "b",
          cost: [
            { name: "instance", monthly: 2, minimum: 0.25 },
            { name: "address", monthly: 3, minimum: 0.5 },
            { name: "volume", monthly: NaN, minimum: NaN },
          ],
        },
        { resource: "c", cost: [] },
        { resource: "d" },
        {
          resource: "e",
          cost: [{ name: "instance", monthly: NaN, minimum: NaN }],
        },
      ],
      toCosts,
      (costs) =>
        assert.deepEqual(costs, {
          paid: [
            { resource: "a", monthly: 1, minimum: 0.1, missing: [] },
            {
              resource: "b",
              monthly: 5,
              minimum: 0.75,
              missing: ["volume"],
            },
          ],
          free: ["c"],
          unknown: ["d", "e"],
          total: 6,
          minimum: 0.85,
        })
    ));
});

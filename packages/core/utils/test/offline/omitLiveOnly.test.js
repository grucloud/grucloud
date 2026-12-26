import assert from "node:assert";
import { describe, it } from "node:test";
import { omitLiveOnly } from "../../omitLiveOnly.js";

const check = ({ userKeys, expected, ...input }) =>
  assert.deepEqual(omitLiveOnly({ userKeys })(input), expected);

describe("omitLiveOnly", () => {
  it("preserves values with custom prototypes", function () {
    const live = Object.create({ origin: "provider" });
    assert.strictEqual(omitLiveOnly()({ live, target: {} }), live);
  });

  it("filters records with null prototypes", () =>
    check({
      live: { __proto__: null, a: 1, extra: 2 },
      target: { a: 1 },
      expected: { a: 1 },
    }));

  it("omits what the provider has added, at any depth", () =>
    check({
      live: { a: 1, added: 1, b: { c: 2, added: {} }, d: [{ e: 3, added: 1 }] },
      target: { a: 1, b: { c: 2 }, d: [{ e: 3 }] },
      expected: { a: 1, b: { c: 2 }, d: [{ e: 3 }] },
    }));

  it("keeps the changed values", () =>
    check({
      live: { a: 1, b: { c: null }, d: 0 },
      target: { a: 2, b: { c: 1 }, d: 1 },
      expected: { a: 1, b: { c: null }, d: 0 },
    }));

  it("omits the properties undefined in target", () =>
    check({ live: { a: 1 }, target: { a: undefined }, expected: {} }));

  it("keeps the items removed from an array", () =>
    check({
      live: { a: [{ b: 1 }, { b: 2 }], c: [1] },
      target: { a: [{ b: 1 }], c: [] },
      expected: { a: [{ b: 1 }, { b: 2 }], c: [1] },
    }));

  it("keeps the policies", () =>
    check({
      live: { Policy: { Statement: [{ Condition: {}, Effect: "Allow" }] } },
      target: { Policy: { Statement: [{ Effect: "Allow" }] } },
      expected: {
        Policy: { Statement: [{ Condition: {}, Effect: "Allow" }] },
      },
    }));

  it("keeps the user keys", () =>
    check({
      userKeys: ["Variables"],
      live: { Env: { Variables: { A: 1, B: 2 }, added: 1 } },
      target: { Env: { Variables: { A: 1 } } },
      expected: { Env: { Variables: { A: 1, B: 2 } } },
    }));

  it("keeps the removable properties, by path", () =>
    check({
      propertiesRemovable: ["Policy", "a.b"],
      live: { Policy: { v: 1 }, a: { b: 1, c: 2 }, d: { Policy: 1 } },
      target: { a: {}, d: {} },
      expected: { Policy: { v: 1 }, a: { b: 1 }, d: {} },
    }));

  it("keeps the dates", () =>
    check({
      live: { date: new Date(0) },
      target: { date: 1 },
      expected: { date: new Date(0) },
    }));

  it("live or target may be missing", () => {
    check({ live: undefined, target: { a: 1 }, expected: undefined });
    check({ live: { a: 1 }, target: undefined, expected: { a: 1 } });
  });
});

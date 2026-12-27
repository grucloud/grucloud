import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { all, applyTo, forEach, pipe } from "riocuru";
import { createSortAsTarget, sortKeysAs } from "../../keyOrder.js";

// deepEqual ignores the order of the keys
const assertCode = (expected) => (actual) =>
  assert.equal(JSON.stringify(actual), JSON.stringify(expected));

const groupType = "SQS::Queue";

const createProvider = (properties) => ({
  getTargetResources: () => [{ groupType, name: "my-queue", properties }],
});

const sortWith = ({ provider, name = "my-queue" }) =>
  pipe(
    {
      provider,
      config: { region: "us-east-1", accountId: () => "123456789012" },
    },
    createSortAsTarget,
    applyTo({ resource: { groupType, name } })
  );

const LIVE = { a: 1, b: 2 };

describe("key order", () => {
  it("preserves non-plain objects instead of converting them to records", function () {
    const live = new Date(0);
    assert.equal(sortKeysAs({})(live), live);
  });

  it("keeps the order of the target", () =>
    pipe(LIVE, sortKeysAs({ b: 0, a: 0 }), assertCode({ b: 2, a: 1 })));

  it("puts the new keys last, in their order", () =>
    pipe(
      { d: 4, a: 1, c: 3, b: 2 },
      sortKeysAs({ b: 0, a: 0, removed: 0 }),
      assertCode({ b: 2, a: 1, d: 4, c: 3 })
    ));

  it("sorts the nested objects and the lists", () =>
    pipe(
      { list: [LIVE, LIVE], nested: { deep: LIVE } },
      sortKeysAs({ nested: { deep: { b: 0, a: 0 } }, list: [{ b: 0, a: 0 }] }),
      assertCode({
        nested: { deep: { b: 2, a: 1 } },
        list: [
          { b: 2, a: 1 },
          { b: 2, a: 1 },
        ],
      })
    ));

  it("keeps the order of the elements of a list", () =>
    pipe(["b", "a"], sortKeysAs(["a", "b"]), assertCode(["b", "a"])));

  // A function is a piece of code, "getId({ ... })" for instance
  it("keeps the values of another type", () =>
    pipe(
      [() => "getId()", "text", 1, true, null, undefined],
      forEach((value) => assert.equal(sortKeysAs({ b: 0, a: 0 })(value), value))
    ));

  it("keeps the object when the target has another type", () =>
    pipe(
      [undefined, null, "text", [LIVE]],
      forEach((target) => assertCode(LIVE)(sortKeysAs(target)(LIVE)))
    ));

  it("reads the order from the resource with the same name", () =>
    pipe(
      LIVE,
      sortWith({
        provider: createProvider(({ config, getId }) => ({
          b: [config.region, config.accountId(), getId({})],
          a: 0,
        })),
      }),
      assertCode({ b: 2, a: 1 })
    ));

  it("keeps the order of a new resource", () =>
    pipe(
      LIVE,
      sortWith({
        provider: createProvider(() => ({ b: 0, a: 0 })),
        name: "new-queue",
      }),
      assertCode(LIVE)
    ));

  it("keeps the order when the properties cannot be read", () =>
    pipe(
      LIVE,
      sortWith({
        provider: createProvider(
          all({ b: ({ missing }) => missing.id, a: () => 0 })
        ),
      }),
      assertCode(LIVE)
    ));

  it("accepts a provider without target resources", () =>
    pipe(LIVE, sortWith({ provider: {} }), assertCode(LIVE)));
});

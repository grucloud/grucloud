import { describe, it } from "node:test";
import assert from "assert";
import { eq, get, isDeepEqual, map, pipe } from "riocuru";
import {
  compare,
  differenceObject,
  flattenObject,
  isPartOf,
} from "../../Common.js";
import { hasTag } from "../../TagName.js";
describe("Common", function () {
  it("flattens nested arrays and keeps unique values in order", function () {
    assert.deepEqual(
      flattenObject({ accumulator: [0] })({ data: [1, { id: 2 }, 1] }),
      [0, 1, 2]
    );
  });
  it("flattenObject", function () {
    const result = pipe(
      { a: true, b: { c: "toto" }, ids: [1, 2], rows: [{ c: "other" }] },
      flattenObject({ filterKey: eq("c") })
    );
    assert.deepEqual(result, ["toto", "other"]);
  });

  // The defaults are added back to resources.js, a list which is written replaces the default one.
  [
    { list: ["a", "b"], expected: {} },
    { list: ["b", "a"], expected: {} },
    { list: ["a", "b", "c"], expected: { list: ["a", "b", "c"] } },
    { list: ["a"], expected: { list: ["a"] } },
    { list: ["c"], expected: { list: ["c"] } },
    { list: [{ a: 1 }], expected: { list: [{ a: 1 }] } },
  ].forEach(({ list, expected }) =>
    it(`differenceObject, the default being a,b: ${JSON.stringify(list)}`, () =>
      assert.deepEqual(
        differenceObject({ list: ["a", "b"] })({ list }),
        expected
      ))
  );

  it("differenceObject 1", function () {
    const result = differenceObject({ b: true })({ a: true });
    assert(
      isDeepEqual(result)({
        a: true,
      })
    );
  });
  it("differenceObject 2", function () {
    const result = differenceObject({ a: false })({ a: true });
    assert(
      isDeepEqual(result)({
        a: true,
      })
    );
  });
  it("differenceObject 3", function () {
    const result = differenceObject({ a: false })({ a: false });
    assert(isDeepEqual(result)({}));
  });
  it("differenceObject 4", function () {
    const result = differenceObject({ a: { a1: 1 } })({
      a: { a2: 2 },
    });
    assert(isDeepEqual(result)({ a: { a2: 2 } }));
  });
  it("differenceObject 5", function () {
    const result = differenceObject({ a: { a1: 1 } })({
      a: { a1: 1 },
    });
    assert(isDeepEqual(result)({}));
  });
  it("differenceObject []", function () {
    const result = differenceObject({ a: ["toto"] })({
      a: ["toto", "new"],
    });
    assert(isDeepEqual(result)({ a: ["toto", "new"] }));
  });
  it("compare detects a size or a length changed to 0", () =>
    pipe(
      {
        live: { size: 1, length: 1 },
        target: { size: 0, length: 0 },
      },
      compare(),
      ({ hasDiff, liveDiff }) => {
        assert.equal(hasDiff, true);
        assert.deepEqual(liveDiff, { updated: { size: 0, length: 0 } });
      }
    ));
  it("compare finds no difference between equal objects", () =>
    pipe(
      { live: { size: 0 }, target: { size: 0 } },
      compare(),
      get("hasDiff"),
      (hasDiff) => assert.equal(Boolean(hasDiff), false)
    ));
  it("compare ignores what the provider has added", () =>
    pipe(
      { live: { a: 1, added: { b: 1 } }, target: { a: 1 } },
      compare(),
      get("hasDiff"),
      (hasDiff) => assert.equal(Boolean(hasDiff), false)
    ));
  it("compare does not show what the provider has added in an update", () =>
    pipe(
      { live: { a: 1, added: 1 }, target: { a: 2 } },
      compare(),
      ({ hasDiff, liveDiff, targetDiff }) =>
        assert.deepEqual(
          { hasDiff, liveDiff, targetDiff },
          {
            hasDiff: true,
            liveDiff: { updated: { a: 2 } },
            targetDiff: { updated: { a: 1 } },
          }
        )
    ));
  it("compare detects a removed array item, label and removable property", () =>
    pipe(
      [
        { live: { a: [1, 2] }, target: { a: [1] } },
        { live: { labels: { a: "1" } }, target: { labels: {} } },
        { live: { b: 1 }, target: {}, propertiesRemovable: ["b"] },
      ],
      map(pipe(compare(), get("hasDiff"))),
      (hasDiffs) => assert.deepEqual(hasDiffs, [true, true, true])
    ));
  it("isPartOf looks for a substring", () =>
    pipe(["s3", "ec2"], map(isPartOf("arn:aws:s3")), (found) =>
      assert.deepEqual(found, [true, false])
    ));
  it("hasTag, with and without a name", () =>
    pipe(
      [{ name: "a-tag", tag: "-tag" }, { tag: "-tag" }],
      map(hasTag),
      (has) => assert.deepEqual(has, [true, false])
    ));
});

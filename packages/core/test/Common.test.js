import { describe, it } from "node:test";
import assert from "assert";
import { eq, identity, isDeepEqual } from "riocuru";
import { differenceObject, flattenObject } from "../Common.js";
describe("Common", function () {
  it("flattenObject", function () {
    const result = flattenObject({
      filterKey: eq(identity, "c"),
    })({
      a: true,
      b: { c: "toto" },
    });
    assert.equal(result[0], "toto");
  });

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
    assert(isDeepEqual(result)({ a: ["new"] }));
  });
});

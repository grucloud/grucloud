import { describe, it } from "node:test";
import assert from "assert";
import { isDeepEqual } from "riocuru";
import { deepOmit, deepOmitByPath } from "../../deepOmit.js";
describe("deepOmit", function () {
  it("deepOmit simple", function () {
    const obj = { a: 1 };
    const result = deepOmit(["a"])(obj);
    assert(isDeepEqual(result)({}));
  });
  it("deepOmit ok", function () {
    const obj = { a: [{ b: 1, c: 2 }, { b: 2 }] };
    const expectedResult = { a: [{ c: 2 }, {}] };
    const result = deepOmit(["a[].b"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepOmit all", function () {
    const obj = { name: "a", prop: "prop" };
    const result = deepOmit(["name", "prop"])(obj);
    assert(isDeepEqual(result)({}));
  });
  it("deepOmit undefined", function () {
    const obj = undefined;
    const expectedResult = undefined;
    const result = deepOmit(["a[].b"])(obj);
    assert.equal(result, expectedResult);
  });
  it("deepOmit empty", function () {
    const obj = { a: 1 };
    const result = deepOmit(["a.b"])(obj);
    assert(isDeepEqual(result)(obj));
  });
  it("deepOmitByPath simple", function () {
    const obj = { a: 1 };
    const result = deepOmitByPath(["a"])(obj);
    assert(isDeepEqual(result)({}));
  });
  it("deepOmitByPath no deep no array", function () {
    const obj = { a: 1, b: 2 };
    const expectedResult = { b: 2 };
    const result = deepOmitByPath(["a"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepOmitByPath deep no array 1", function () {
    const obj = { a: { b: 2, c: 3 } };
    const expectedResult = { a: { c: 3 } };
    const result = deepOmitByPath(["a", "b"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });

  it("deepOmitByPath deep no array 2", function () {
    const obj = { a: { b: 2, c: 3 }, b: 2 };
    const expectedResult = { a: { c: 3 }, b: 2 };
    const result = deepOmitByPath(["a", "b"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepOmitByPath deep no array, remove undefined", function () {
    const obj = { a: { b: 2 }, c: 1 };
    const expectedResult = { a: {}, c: 1 };
    const result = deepOmitByPath(["a", "b"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepOmitByPath with array", function () {
    const obj = { a: [{ b: 1, c: 2 }, { b: 2 }] };
    const expectedResult = { a: [{ c: 2 }, {}] };
    const result = deepOmitByPath(["a[]", "b"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepOmitByPath not in object", function () {
    const obj = { a: 1 };
    const result = deepOmitByPath(["b"])(obj);
    assert(isDeepEqual(result)(obj));
  });
  it("deepOmitByPath with array not in object", function () {
    const obj = { a: 1 };
    const result = deepOmitByPath(["b[]"])(obj);
    assert(isDeepEqual(result)(obj));
  });
  it("deepOmitByPath with array deep", function () {
    const obj = {};
    const result = deepOmitByPath(["a", "b[]", "c"])(obj);
    assert(isDeepEqual(result)(obj));
  });
  it("deepOmitByPath empty all array", function () {
    const obj = { a: [{ b: 2 }], c: 3 };
    const result = deepOmitByPath(["a[]", "b"])(obj);
    assert(isDeepEqual(result)({ a: [{}], c: 3 }));
  });
  it("deepOmitByPath BillingModeSummary", function () {
    const obj = {
      a: 1,
    };
    const result = deepOmit(["b.c"])(obj);
    assert(isDeepEqual(result)({ a: 1 }));
  });
  it("deepOmit path contains array, no omit", function () {
    const obj = {
      a: 1,
    };
    const result = deepOmit([["b", "c"]])(obj);
    assert(isDeepEqual(result)({ a: 1 }));
  });
  it("deepOmit path contains array deep", function () {
    const obj = {
      "deployment.kubernetes.io/revision": "1",
    };
    const result = deepOmit([["deployment.kubernetes.io/revision"]])(obj);
    assert(isDeepEqual(result)({}));
  });
  it("deepOmit path contains array", function () {
    const obj = {
      b: { c: 1 },
    };
    const result = deepOmit([["b", "c"]])(obj);
    assert(isDeepEqual(result)({ b: {} }));
  });

  it("deepOmitByPath paths undefined", function () {
    const obj = {
      a: 1,
    };
    const result = deepOmit()(obj);
    assert(isDeepEqual(result)(obj));
  });
});

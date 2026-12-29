import { describe, it } from "node:test";
import assert from "assert";
import { isDeepEqual } from "riocuru";
import { deepPick, deepPickByPath } from "../../deepPick.js";
describe("deepPick", function () {
  it("combines fields from the same array elements", function () {
    const users = [{ id: 1, name: "Ada", password: "secret" }, { id: 2 }];
    assert.deepEqual(deepPick(["users[].id", "users[].name"])({ users }), {
      users: [{ id: 1, name: "Ada" }, { id: 2 }],
    });
  });
  it("deepPick ok", function () {
    const obj = { a: [{ b: 1, c: 2 }, { b: 2 }] };
    const expectedResult = { a: [{ b: 1 }, { b: 2 }] };
    const result = deepPick(["a[].b"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepPick obj order", function () {
    const obj = { name: "a", prop: "prop" };
    const result = deepPick(["name", "prop"])(obj);
    assert(isDeepEqual(result)(obj));
  });
  it("deepPick undefined", function () {
    const obj = undefined;
    const expectedResult = undefined;
    const result = deepPick(["a[].b"])(obj);
    assert.equal(result, expectedResult);
  });
  it("deepPick empty", function () {
    const obj = { a: 1 };
    const expectedResult = {};
    const result = deepPick(["a.b"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepPickByPath no deep no array", function () {
    const obj = { a: 1, b: 2 };
    const expectedResult = { a: 1 };
    const result = deepPickByPath(["a"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepPickByPath deep no array", function () {
    const obj = { a: { b: 2, c: 3 } };
    const expectedResult = { a: { b: 2 } };
    const result = deepPickByPath(["a", "b"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepPickByPath with array", function () {
    const obj = { a: [{ b: 1, c: 2 }, { b: 2 }] };
    const expectedResult = { a: [{ b: 1 }, { b: 2 }] };
    const result = deepPickByPath(["a[]", "b"])(obj);
    assert(isDeepEqual(result)(expectedResult));
  });
  it("deepPickByPath not in object", function () {
    const obj = { a: 1 };
    const result = deepPickByPath(["b"])(obj);
    assert(isDeepEqual(result)({}));
  });
  it("deepPickByPath with array not in object", function () {
    const obj = { a: 1 };
    const result = deepPickByPath(["b[]"])(obj);
    assert(isDeepEqual(result)({}));
  });
  it("deepPick empty paths", function () {
    const obj = { a: 1 };
    const result = deepPick()(obj);
    assert(isDeepEqual(result)(obj));
  });
});

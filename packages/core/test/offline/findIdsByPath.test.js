import { describe, it } from "node:test";
import assert from "assert";
import { findIdsByPath } from "../../Common.js";
const obj = {
  //
  a: { a1: 1 },
  b: [{ id: 2 }, { id: 3 }],
};

describe("findIdsByPath", function () {
  it("findIdsByPath id", function () {
    const result = findIdsByPath({ pathId: "a.a1" })(obj);
    assert.deepEqual(result, [1]);
  });
  it("findIdsByPath ids", function () {
    const result = findIdsByPath({ pathId: "b[].id" })(obj);
    assert.deepEqual(result, [2, 3]);
  });
});

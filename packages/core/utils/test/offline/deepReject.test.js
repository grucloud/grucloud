import { describe, it } from "node:test";
import assert from "assert";
import { isDeepEqual, isEmpty } from "riocuru";
import { deepReject } from "../../deepReject.js";
describe("deepReject", function () {
  it("deepReject simple", function () {
    const obj = {
      a: 1,
      b: null,
      c: { a: 2, b: null },
      d: undefined,
      e: [null, { a: 1, b: null }],
    };
    const result = deepReject(([key, value]) => isEmpty(value))(obj);
    assert(isDeepEqual(result)({ a: 1, c: { a: 2 }, e: [null, { a: 1 }] }));
  });
});

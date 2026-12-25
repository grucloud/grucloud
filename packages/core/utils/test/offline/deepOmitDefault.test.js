import { describe, it } from "node:test";
import assert from "assert";
import { isDeepEqual } from "riocuru";
import { deepOmitDefaults } from "../../deepOmitDefault.js";
describe("deepDefault", function () {
  it("deepDefault key already set", function () {
    const obj = { a: 1, b: 2 };
    const result = deepOmitDefaults([["b", 2]])(obj);
    assert(isDeepEqual(result)({ a: 1 }));
  });
});

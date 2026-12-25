import { describe, it } from "node:test";
import assert from "assert";
import { isDeepEqual, pipe, when } from "riocuru";
import { deepMap } from "../../deepMap.js";
describe("deepMap", function () {
  it("deepMap simple", function () {
    const obj = {
      root: { a: "a", b: "b" },
    };
    const result = deepMap(
      pipe(
        when(
          ([key, value]) => key == "b",
          ([key, value]) => [key, "b1"]
        )
      )
    )(obj);
    assert(isDeepEqual(result)({ root: { a: "a", b: "b1" } }));
  });
});

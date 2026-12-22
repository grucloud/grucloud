import { describe, it } from "node:test";
import assert from "assert";
import { pipe } from "riocuru";
import { formatContent } from "../generatorUtils.js";
describe("generatorUtils", function () {
  it("formatContent exp1", () =>
    pipe(
      formatContent({ content: "console.log('toto');const a=1;\n" }),
      (result) => {
        assert.equal(result, 'console.log("toto");\n');
      }
    )());
  it("formatContent remove unused variable", () =>
    pipe(formatContent({ content: "const a = 1;" }), (result) => {
      assert.equal(result, "");
    })());
});

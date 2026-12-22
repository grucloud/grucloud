import { describe, it } from "node:test";
import assert from "assert";
import { pipe } from "riocuru";
import { formatContent } from "../generatorUtils.js";
import { resourcesTpl } from "../resourcesTpl.js";

const formatResources = (resourcesCode) =>
  formatContent({ content: resourcesTpl({ resourcesCode }) });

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

  it("omits Riocuru when helper names appear only in resource data", () =>
    pipe(formatResources('{ name: "pipe", get: "find" }'), (output) => {
      assert.doesNotMatch(output, /riocuru/);
      assert.match(output, /export const createResources = \(\) =>/);
      assert.match(output, /name: "pipe", get: "find"/);
    })());

  it("injects only the Riocuru helpers used by a generated filter", () =>
    pipe(
      formatResources(
        '{ filterLives: pipe(get("resources"), find(eq(get("id"), 1))) }'
      ),
      (output) => {
        assert.doesNotMatch(output, /import /);
        assert.match(output, /riocuru: \{ pipe, get, eq, find \}/);
      }
    )());
});

import { describe, it } from "node:test";
import assert from "assert";
import { applyTo, noop, pipe, tap } from "riocuru";
import { formatContent } from "../../generatorUtils.js";
import { resourcesTpl } from "../../resourcesTpl.js";

const formatResources = (resourcesCode) =>
  formatContent({ content: resourcesTpl({ resourcesCode }) });

const assertEqual = (expected) => (actual) =>
  assert.strictEqual(actual, expected);

const rejects = (error) => (run) => assert.rejects(run, error);

describe("generatorUtils", function () {
  it("formats the code", () =>
    pipe(
      { content: "console.log('toto');const a=1;\n" },
      formatContent,
      applyTo(),
      assertEqual('console.log("toto");\nconst a = 1;\n')
    ));

  it("fails on a syntax error", (t) =>
    pipe(
      { content: "const a = {" },
      tap(() => t.mock.method(console, "error", noop)),
      formatContent,
      rejects(SyntaxError)
    ));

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

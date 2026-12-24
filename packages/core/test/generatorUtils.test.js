import { describe, it } from "node:test";
import assert from "assert";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { applyTo, forEach, noop, pipe, tap } from "riocuru";
import { formatContent } from "../generatorUtils.js";
import { resourcesTpl } from "../resourcesTpl.js";

const formatResources = (resourcesCode) =>
  formatContent({ content: resourcesTpl({ resourcesCode }) });

const assertEqual = (expected) => (actual) =>
  assert.strictEqual(actual, expected);

const rejects = (error) => (run) => assert.rejects(run, error);

const formatted = [
  [
    "removes an unused import",
    "import { a, b } from 'a'; a();",
    'import { a } from "a";\na();\n',
  ],
  [
    "removes an import that is not used at all",
    "import a from 'a'; import * as b from 'b'; c();",
    "c();\n",
  ],
  [
    "removes one of several variables",
    "const a = 1, b = 2; export { b };",
    "const b = 2;\nexport { b };\n",
  ],
  [
    "removes a variable that is only used by an unused one",
    "const a = 1; const b = a; c();",
    "c();\n",
  ],
  [
    "keeps a call whose result is not used",
    "const a = create();",
    "const a = create();\n",
  ],
  [
    "removes the unused properties of a parameter",
    "export const f = ({ a, b, c }) => b;",
    "export const f = ({ b }) => b;\n",
  ],
  [
    "keeps an unused parameter before a used one",
    "export const f = (a, b, c) => b;",
    "export const f = (a, b) => b;\n",
  ],
  [
    "keeps the names that are not defined",
    "module.exports = process.env.A;",
    "module.exports = process.env.A;\n",
  ],
  [
    "keeps an eslint comment",
    "// eslint-disable-next-line no-foo\nexport const a = 1;",
    "// eslint-disable-next-line no-foo\nexport const a = 1;\n",
  ],
  [
    "reads recent syntax",
    "import a from './a.json' with { type: 'json' }; export const b = a?.c ?? (await d());",
    'import a from "./a.json" with { type: "json" };\nexport const b = a?.c ?? (await d());\n',
  ],
];

const silence = (t) => (method) => t.mock.method(console, method, noop);

const inTmpDir = (name) => path.join(os.tmpdir(), name);
const changeDirectory = (dir) => process.chdir(dir);

// An ESLint config that fails when it is loaded
const writeConfig = (dir) =>
  fs.writeFile(
    path.join(dir, "eslint.config.mjs"),
    "throw Error('the config of the project');"
  );

const createProject = pipe(inTmpDir, fs.mkdtemp, tap(writeConfig));

const removeDirectory = (dir) => fs.rm(dir, { recursive: true });

describe("formatContent", () => {
  pipe(
    formatted,
    forEach(([name, content, expected]) =>
      it(name, () =>
        pipe({ content }, formatContent, applyTo(), assertEqual(expected))
      )
    )
  );

  it("fails on a syntax error", (t) =>
    pipe(
      ["log", "error"],
      forEach(silence(t)),
      () => ({ content: "const a = {" }),
      formatContent,
      rejects(SyntaxError)
    ));

  it("ignores the ESLint config of the project", (t) =>
    pipe(
      "gc-eslint-",
      createProject,
      tap(pipe(process.cwd, (cwd) => t.after(() => process.chdir(cwd)))),
      tap((dir) => t.after(() => removeDirectory(dir))),
      tap(changeDirectory),
      formatContent({ content: "const a = 1; b();" }),
      assertEqual("b();\n")
    ));
});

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

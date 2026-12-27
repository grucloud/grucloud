import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import fs, { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { it } from "node:test";
import { promisify } from "node:util";
import {
  all,
  append,
  assign,
  get,
  identity,
  pipe,
  prepend,
  tap,
  tryCatch,
} from "riocuru";

const bin = join(import.meta.dirname, "..", "bin.js");

const execute = promisify(execFile);

// js-format with the arguments: { code, stdout, stderr }, also when it fails
const run = pipe(
  prepend(bin),
  tryCatch((args) => execute(process.execPath, args), identity),
  ({ code = 0, stdout, stderr }) => ({ code, stdout, stderr })
);

// The same, with the file at the end
const runOn = (options) => pipe(get("file"), (file) => [...options, file], run);

const equalTo = (expected) => (actual) => assert.deepEqual(actual, expected);

const readAs = (encoding) => (file) => readFile(file, encoding);

const contentOf = pipe(get("file"), readAs("utf8"));

// { file }: a file with the content, in a temporary directory
const withFile = (content) => (context) =>
  pipe(
    tmpdir(),
    append("/js-format-"),
    mkdtemp,
    tap((directory) => context.after(() => rm(directory, { recursive: true }))),
    (directory) => ({ file: `${directory}/a.js` }),
    tap(({ file }) => fs.writeFile(file, content))
  );

const CODE = "f(\n  () => a,\n  () => b)";

it(
  "prints the formatted code",
  pipe(
    withFile(CODE),
    runOn(["--trailing-comma", "es5"]),
    equalTo({ code: 0, stdout: "f(\n  () => a,\n  () => b\n);\n", stderr: "" })
  )
);

it(
  "--check prints the files to format, --write formats them",
  pipe(
    withFile(CODE),
    assign({ before: runOn(["--check"]) }),
    tap(runOn(["--write"])),
    assign({ content: contentOf, after: runOn(["--check"]) }),
    ({ file, ...actual }) =>
      assert.deepEqual(actual, {
        before: { code: 1, stdout: `${file}\n`, stderr: "" },
        content: "f(\n  () => a,\n  () => b,\n);\n",
        after: { code: 0, stdout: "", stderr: "" },
      })
  )
);

const LOST = "for (;;) {\n  break /* a */;\n}\n";

it(
  "a file is left as it is when a comment would be lost, and the error has its name",
  pipe(
    withFile(LOST),
    assign({ result: runOn(["--write"]) }),
    assign({ content: contentOf }),
    all({
      code: get("result.code"),
      content: get("content"),
      hasName: ({ file, result }) =>
        result.stderr.includes(
          `SyntaxError: ${file}: JavaScript: a comment would be lost`
        ),
    }),
    equalTo({ code: 1, content: LOST, hasName: true })
  )
);

it("without a file, shows how to use it", () =>
  pipe(
    [],
    run,
    tap(({ stderr }) => assert.match(stderr, /^Usage: js-format/)),
    get("code"),
    equalTo(1)
  ));

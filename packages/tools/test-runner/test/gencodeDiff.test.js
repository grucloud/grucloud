import assert from "node:assert/strict";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { all, first, pipe, tap } from "riocuru";
import { collectGencodeDiffs } from "../gencodeDiff.js";

const PREFIX = path.join(tmpdir(), "gencode-diff-");

const setup = ({ original, generated }) =>
  pipe(
    () => mkdtemp(PREFIX),
    all({
      directory: (root) => path.join(root, "examples", "Lambda", "simple"),
      artifactsDir: (root) =>
        path.join(root, "examples", "Lambda", "simple", "artifacts"),
    }),
    tap(({ artifactsDir }) => mkdir(artifactsDir, { recursive: true })),
    tap(({ directory }) =>
      writeFile(path.join(directory, "resources.js"), original)
    ),
    tap(({ artifactsDir }) =>
      writeFile(path.join(artifactsDir, "resources.js"), generated)
    ),
    ({ directory }) => [{ name: "Lambda/simple", directory }]
  )();

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const assertMatch = (pattern) => (value) => assert.match(value, pattern);

describe("gencodeDiff", () => {
  it("returns empty when artifacts/resources.js matches resources.js", () =>
    pipe(
      { original: "export const a = 1;\n", generated: "export const a = 1;\n" },
      setup,
      collectGencodeDiffs,
      assertEqual([])
    ));

  it("returns unified diff when artifacts/resources.js differs", () =>
    pipe(
      { original: "export const a = 1;\n", generated: "export const a = 2;\n" },
      setup,
      collectGencodeDiffs,
      tap(pipe(first, assertMatch(/-export const a = 1;/))),
      tap(pipe(first, assertMatch(/\+export const a = 2;/)))
    ));
});

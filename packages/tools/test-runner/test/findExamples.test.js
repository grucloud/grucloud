import assert from "node:assert/strict";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { all, forEach, get, map, pipe, pluck, set, tap } from "riocuru";
import { findExamples } from "../findExamples.js";

const PREFIX = path.join(tmpdir(), "test-runner-");

const FILES = [
  "Lambda/simple/resources.js",
  "Lambda/simple/package.json",
  // Inside of an example
  "Lambda/simple/sub/resources.js",
  "Lambda/simple/sub/package.json",
  "Lambda/no-package/resources.js",
  "Lambda/node_modules/pkg/resources.js",
  "Lambda/node_modules/pkg/package.json",
  "RDS/postgres/resources.js",
  "RDS/postgres/package.json",
];

const writeEmpty = (file) => writeFile(file, "");

const writeFiles = (root) =>
  pipe(
    FILES,
    map((name) => path.join(root, name)),
    forEach(
      pipe(
        tap((file) => mkdir(path.dirname(file), { recursive: true })),
        writeEmpty
      )
    )
  );

const createRoot = pipe(() => mkdtemp(PREFIX), tap(writeFiles));

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const findNames = pipe(
  findExamples,
  all({
    examples: pipe(get("examples"), pluck("name")),
    skipped: pipe(get("skipped"), pluck("name")),
  })
);

const inRoot = (name) =>
  pipe(createRoot, (root) => ({ root: path.join(root, name) }))();

describe("findExamples", () => {
  it("skips the expensive examples and the excluded directories", () =>
    pipe(
      "",
      inRoot,
      findNames,
      assertEqual({ examples: ["Lambda/simple"], skipped: ["RDS/postgres"] })
    ));

  it("returns the expensive examples too", () =>
    pipe(
      "",
      inRoot,
      set("withExpensive", true),
      findNames,
      assertEqual({ examples: ["Lambda/simple", "RDS/postgres"], skipped: [] })
    ));

  it("returns the examples once when a service is listed twice", () =>
    pipe(
      "",
      inRoot,
      set("services", ["Lambda", "RDS", "Lambda", "Lambda/simple"]),
      findNames,
      assertEqual({ examples: ["Lambda/simple", "RDS/postgres"], skipped: [] })
    ));

  it("does not skip an expensive service which is the root", () =>
    pipe(
      "RDS",
      inRoot,
      findNames,
      assertEqual({ examples: ["postgres"], skipped: [] })
    ));

  it("accepts the directory of an example", () =>
    pipe(
      "RDS/postgres",
      inRoot,
      findNames,
      assertEqual({ examples: ["postgres"], skipped: [] })
    ));
});

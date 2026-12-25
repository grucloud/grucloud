// node --test succeeds when its pattern has no file: a test moved elsewhere would not run anymore.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { globSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  all,
  callProp,
  filter,
  filterOut,
  flatMap,
  get,
  isEmpty,
  map,
  pipe,
  pluck,
} from "riocuru";

const root = path.resolve(import.meta.dirname, "..");

const listFiles = (pattern) =>
  pipe(
    () => execFileSync("git", ["ls-files", pattern], { cwd: root }),
    callProp("toString"),
    callProp("split", "\n"),
    filterOut(isEmpty)
  )();

const readJson = (file) =>
  pipe(
    () => path.resolve(root, file),
    (filename) => readFileSync(filename, "utf-8"),
    JSON.parse
  )();

const isOffline = callProp(
  "match",
  /(\.offline|\/offline\/[^/]+)\.test\.m?js$/
);

const packages = pipe(
  () => "packages/**/package.json",
  listFiles,
  map(
    all({
      directory: path.dirname,
      name: pipe(readJson, get("name")),
      script: pipe(readJson, get("scripts.test:offline")),
    })
  ),
  filter(get("script"))
)();

// The files which match the quoted pattern of the script
const filesOf = ({ directory, script }) =>
  pipe(
    () => script,
    callProp("match", /'([^']+)'/),
    get("[1]"),
    (pattern) => globSync(pattern, { cwd: path.resolve(root, directory) }),
    map((file) => path.join(directory, file))
  )();

describe("the offline tests", () => {
  it("are all run by a test:offline script", () =>
    pipe(
      () => "packages/**js",
      listFiles,
      filter(isOffline),
      filterOut((file) => flatMap(filesOf)(packages).includes(file)),
      (missing) => assert.deepEqual(missing, [])
    )());

  it("are run for each package by the script of the root", () =>
    pipe(
      () => packages,
      pluck("name"),
      filterOut((name) =>
        readJson("package.json").scripts["test:offline"].includes(
          `--filter ${name} `
        )
      ),
      (missing) => assert.deepEqual(missing, [])
    )());

  packages.forEach((pkg) =>
    it(`${pkg.name} has offline tests`, () =>
      assert.notEqual(filesOf(pkg).length, 0))
  );
});

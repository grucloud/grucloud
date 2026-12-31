import assert from "node:assert/strict";
import { glob, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { it } from "node:test";
import {
  all,
  assign,
  callProp,
  eq,
  filter,
  flatMap,
  get,
  identity,
  map,
  match,
  not,
  pipe,
  prepend,
  replace,
  tap,
  toUpperCase,
} from "riocuru";
import { findClientPackage, hasOwnClient } from "../ownClients.js";

const require = createRequire(import.meta.url);

const ROOT = path.join(import.meta.dirname, "..");

const readSource = (file) => readFile(path.join(ROOT, file), "utf-8");

const omitComments = replace(/^\s*\/\/.*$/gm, "");

const findPackage = pipe(match(/^ {2}package: "([\w-]+)"/m), get("1", ""));

// method: "getThing", and endpoint().getThing
const findMethods = pipe(
  callProp("matchAll", /\bmethod: "(\w+)"|\bendpoint\([^()]*\)\s*\.(\w+)/g),
  Array.from,
  map(([, method, called]) => method ?? called)
);

const isUnknown = ({ operations }) =>
  pipe(replace(/^./, toUpperCase), (action) =>
    pipe(operations, get([action, "action"]), not(eq(action)))
  );

const findUnknown = ({ file, methods, operations }) =>
  pipe(methods, filter(isUnknown({ operations })), map(prepend(`${file} `)));

const readFiles = () =>
  Array.fromAsync(
    glob("*/*.js", { cwd: ROOT, exclude: ["node_modules/**", "test/**"] })
  );

const readResource = pipe(
  all({ file: identity, source: pipe(readSource, omitComments) }),
  assign({
    packageName: pipe(get("source"), findPackage),
    methods: pipe(get("source"), findMethods),
  })
);

// When AWS cannot change a resource, use updateByOperations({ name, operations: [] }),
// which fails with a clear message
const assertNone = (unknown) => assert.deepEqual(unknown, []);

it("only calls operations that AWS has", () =>
  pipe(
    readFiles,
    map(readResource),
    filter(pipe(get("packageName"), hasOwnClient)),
    map(
      assign({
        operations: pipe(get("packageName"), findClientPackage, require),
      })
    ),
    tap((resources) => assert(resources.length > 700)),
    flatMap(findUnknown),
    assertNone
  )());

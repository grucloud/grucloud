// Writes the readOnlyFields.json of the services which have one: the fields that AWS gives, and that it
// does not accept. They are omitted from the comparison and from the generated code.
//
// pnpm run read-only-fields: the schemas are downloaded from github.com/aws/api-models-aws
//
// Read the changes before committing them. A field that the resource needs, in its name for
// instance, goes in its "keepProperties". Keep the secrets in "omitProperties": they must not
// depend on the schema.
//
// To add a service: create its readOnlyFields.json with the "model", which is the path of its
// schema, and call withReadOnlyFields in its Spec.js.
// Not SQS: its attributes are a map, whose schema does not tell which ones are read-only.
import assert from "node:assert/strict";
import { glob, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  all,
  and,
  assign,
  callProp,
  filter,
  filterOut,
  first,
  forEach,
  get,
  identity,
  isEmpty,
  isString,
  last,
  map,
  pipe,
  tap,
} from "riocuru";
import { findReadOnlyFields } from "./readOnlyFields.js";
import { readShapes } from "./schemas.js";

const PROVIDER = path.join(import.meta.dirname, "..");

const findFiles = (pattern) =>
  Array.fromAsync(glob(pattern, { cwd: PROVIDER }));

const inProvider = (file) => path.join(PROVIDER, file);

const readText = (file) => readFile(file, "utf8");

const readModel = pipe(inProvider, readText, JSON.parse, get("model"));

const importSpecs = pipe(
  (file) => `${path.dirname(file)}/*Spec.js`,
  findFiles,
  tap((files) => assert.equal(files.length, 1, `one Spec.js: ${files}`)),
  first,
  inProvider,
  (file) => import(file),
  ({ default: createSpecs }) => createSpecs({})
);

// The other ones have their own functions to read, or to create
const hasOperations = and(
  pipe(get("operations.create"), isString),
  pipe(get("operations.read.method"), isString)
);

// Some resources have their own function to update: "Table" => "updateTable"
const findUpdate = ({ type, operations }) =>
  operations.update ?? `update${type}`;

const toOperations = all({
  create: get("operations.create"),
  read: get("operations.read"),
  update: findUpdate,
});

const toFields = (shapes) =>
  pipe(
    toOperations,
    (operations) => ({ shapes, operations }),
    findReadOnlyFields,
    callProp("toSorted")
  );

const findFields = ({ specs, shapes }) =>
  pipe(
    specs,
    filter(hasOperations),
    map(all([get("type"), toFields(shapes)])),
    filterOut(pipe(last, isEmpty)),
    Object.fromEntries
  );

const writeFields = ({ file, model, resources }) =>
  writeFile(
    inProvider(file),
    `${JSON.stringify({ model, resources }, undefined, 2)}\n`
  );

pipe(
  () => "*/readOnlyFields.json",
  findFiles,
  forEach(
    pipe(
      all({ file: identity, model: readModel, specs: importSpecs }),
      assign({ shapes: pipe(get("model"), readShapes) }),
      assign({ resources: findFields }),
      writeFields
    )
  )
)();

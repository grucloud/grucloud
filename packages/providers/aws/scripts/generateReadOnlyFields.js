// Writes the readOnlyFields.json of the services below: the fields that AWS gives, and that it
// does not accept. They are omitted from the comparison and from the generated code.
//
// pnpm run read-only-fields: the schemas are downloaded from github.com/aws/api-models-aws
//
// Read the changes before committing them. A field that the resource needs, in its name for
// instance, goes in its "keepProperties".
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import {
  all,
  and,
  assign,
  callProp,
  filter,
  filterOut,
  forEach,
  get,
  isEmpty,
  last,
  map,
  pipe,
  tap,
} from "riocuru";
import createDynamoDB from "../DynamoDB/DynamoDBSpec.js";
import createEFS from "../EFS/EFSSpec.js";
import { findReadOnlyFields } from "./readOnlyFields.js";

const MODELS =
  "https://raw.githubusercontent.com/aws/api-models-aws/main/models";

// To add a service: start with a readOnlyFields.json which contains {}, and call
// withReadOnlyFields in its Spec.js.
// Not SQS: its attributes are a map, whose schema does not tell which ones are read-only.
const SERVICES = [
  {
    directory: "DynamoDB",
    createSpecs: createDynamoDB,
    model: "dynamodb/service/2012-08-10/dynamodb-2012-08-10.json",
  },
  {
    directory: "EFS",
    createSpecs: createEFS,
    model: "efs/service/2015-02-01/efs-2015-02-01.json",
  },
];

const readShapes = pipe(
  ({ model }) => `${MODELS}/${model}`,
  fetch,
  tap(({ ok, status, url }) => assert(ok, `${url}: ${status}`)),
  callProp("json"),
  get("shapes")
);

// The other ones have their own functions to read, or to create
const hasOperations = and(
  get("operations.create"),
  get("operations.read.method")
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

const writeFields = ({ directory, fields }) =>
  writeFile(
    path.join(import.meta.dirname, "..", directory, "readOnlyFields.json"),
    `${JSON.stringify(fields, undefined, 2)}\n`
  );

pipe(
  () => SERVICES,
  forEach(
    pipe(
      assign({
        specs: ({ createSpecs }) => createSpecs({}),
        shapes: readShapes,
      }),
      assign({ fields: findFields }),
      writeFields
    )
  )
)();

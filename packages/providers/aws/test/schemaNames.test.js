// pnpm run test:schemas: downloads the schemas of all the services, without any AWS account
import assert from "node:assert/strict";
import { glob } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import {
  assign,
  filter,
  flatMap,
  get,
  groupBy,
  map,
  pipe,
  prepend,
} from "riocuru";
import {
  findUnknownErrors,
  findWrongFields,
  findWrongPaging,
} from "../scripts/schemaNames.js";
import { findWrongTags, hasTagger } from "../scripts/schemaTags.js";
import { findModels, readShapes } from "../scripts/schemas.js";

const ROOT = path.join(import.meta.dirname, "..");

const findSpecFiles = () =>
  Array.fromAsync(glob("*/*Spec.js", { cwd: ROOT, exclude: ["node_modules"] }));

const inProvider = (file) => path.join(ROOT, file);

const readSpecs = pipe(
  inProvider,
  (file) => import(file),
  ({ default: createSpecs }) => createSpecs({ region: "us-east-1" }),
  // S3 and a few others create their clients themselves
  filter(get("operations.model.package")),
  map(
    assign({
      name: ({ group, type }) => `${group}::${type}`,
      model: get("operations.model"),
    })
  )
);

const readService = (models) =>
  assign({ shapes: ({ packageName }) => readShapes(models[packageName]) });

const toResources = ({ shapes, resources }) =>
  pipe(resources, map(assign({ shapes: () => shapes })));

const readResources = (models) =>
  pipe(
    findSpecFiles,
    flatMap(readSpecs),
    groupBy(get("model.package")),
    Array.from,
    map(([packageName, resources]) => ({ packageName, resources })),
    map.pool(16, readService(models)),
    flatMap(toResources)
  )();

const assertNone = (wrong) => assert.deepEqual(wrong, []);

// Downloaded once for all the tests
const resources = pipe(findModels, readResources)();

const findAll = ({ find, canCheck = () => true }) =>
  pipe(
    () => resources,
    filter(canCheck),
    flatMap((resource) =>
      pipe(resource, find, map(prepend(`${resource.name} `)))
    )
  )();

describe("the names in the schemas of AWS", () => {
  it(
    "checks the resources of all the services",
    pipe(
      () => resources,
      ({ length }) => assert(length > 750)
    )
  );

  it("only reads the fields that the operations give", () =>
    pipe({ find: findWrongFields }, findAll, assertNone));

  it("reads all the pages", () =>
    pipe({ find: findWrongPaging }, findAll, assertNone));

  it("tags and untags the resources", () =>
    pipe({ find: findWrongTags, canCheck: hasTagger }, findAll, assertNone));

  it("only ignores the errors that the services have", () =>
    pipe({ find: findUnknownErrors }, findAll, assertNone));
});

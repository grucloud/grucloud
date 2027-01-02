import assert from "node:assert/strict";
import { glob } from "node:fs/promises";
import path, { dirname } from "node:path";
import { describe, it } from "node:test";
import {
  applyTo,
  callProp,
  filter,
  flatMap,
  forEach,
  get,
  lt,
  map,
  pipe,
  size,
  tap,
} from "riocuru";
import { createCost } from "../AwsCost.js";

const directory = path.resolve(import.meta.dirname, "..");

const config = { region: "us-east-1" };

// "EMR/EMRPrices.json" => the definitions of EMR
const importSpecs = pipe(
  dirname,
  (service) => import(`../${service}/index.js`),
  callProp("default", { config })
);

const readSpecs = pipe(
  (pattern) => glob(pattern, { cwd: directory }),
  Array.fromAsync,
  map(importSpecs),
  flatMap(filter(get("cost")))
);

const assertMany = pipe(size, lt(50), assert);

const assertCost = (spec) =>
  pipe(
    spec,
    callProp("cost", { config, dependencies: () => ({}) }),
    applyTo({}),
    (items) => assert(Array.isArray(items), `${spec.group}::${spec.type}`)
  );

const EC2 = path.join(directory, "EC2");

describe("the priced services", () => {
  it("do not fail without properties: the price is unknown", () =>
    pipe("*/*Prices.json", readSpecs, tap(assertMany), forEach(assertCost)));

  it("have their own names, as their prices can be merged", () => {
    assert.throws(() => createCost(EC2, EC2), /several services/);
  });
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, identity, pipe } from "riocuru";
import { LightsailDatabase } from "../LightsailDatabase.js";
import { createCost } from "../../AwsCost.js";

const { create, destroy } = LightsailDatabase({
  cost: createCost(),
  compare: identity,
});

const MINUTE = 60e3;

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("Lightsail::Database", () => {
  // AWS refuses to delete a database without this parameter or the name of a snapshot.
  it("is deleted without a final snapshot", () =>
    pipe(
      { relationalDatabaseName: "my-db", state: "available" },
      destroy.pickId,
      assertEqual({ relationalDatabaseName: "my-db", skipFinalSnapshot: true })
    ));

  it("has 40 minutes to be created", () =>
    pipe(
      create,
      get("configIsUp"),
      ({ retryCount, retryDelay }) => retryCount * retryDelay,
      assertEqual(40 * MINUTE)
    ));
});

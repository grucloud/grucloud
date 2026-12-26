import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, pipe } from "riocuru";
import { RDSDBInstance } from "../RDSDBInstance.js";

const compare = () => () => ({});

const createPayload = (payload) =>
  pipe(
    { compare },
    RDSDBInstance,
    get("create.filterPayload"),
    applyTo(payload)
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// AWS returns the storage type of the cluster, but does not want it: "Not applicable"
describe("RDS::DBInstance storage type", () => {
  it("is not sent for an instance of a cluster", () =>
    pipe(
      {
        Engine: "neptune",
        DBClusterIdentifier: "my-cluster",
        StorageType: "aurora",
      },
      createPayload,
      assertEqual({ Engine: "neptune", DBClusterIdentifier: "my-cluster" })
    ));

  it("is sent for another instance", () =>
    pipe(
      { Engine: "postgres", StorageType: "gp3" },
      createPayload,
      assertEqual({ Engine: "postgres", StorageType: "gp3" })
    ));
});

import path from "node:path";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, pipe } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { compareAws } from "../../AwsCommon.js";
import { RDSDBInstance } from "../RDSDBInstance.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const compare = () => () => ({});

const createPayload = (payload) =>
  pipe(
    { compare, cost },
    RDSDBInstance,
    get("create.filterPayload"),
    applyTo(payload)
  );

const updatePayload = (payload) =>
  pipe(
    { compare, cost },
    RDSDBInstance,
    get("update.filterParams"),
    applyTo({ payload, live: { DBInstanceIdentifier: "my-instance" } })
  );

const generateProperties = (live) =>
  pipe(
    { compare, cost },
    RDSDBInstance,
    get("filterLive"),
    applyTo({}),
    applyTo(live)
  );

const spec = RDSDBInstance({ compare: compareAws({}), cost });

const isDifferent = ({ target, live }) =>
  pipe({ ...spec, target, live }, spec.compare, get("hasDataDiff"));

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

  it("is not sent to update an instance of a cluster", () =>
    pipe(
      { DBClusterIdentifier: "my-cluster", StorageType: "gp2" },
      updatePayload,
      assertEqual({
        DBClusterIdentifier: "my-cluster",
        DBInstanceIdentifier: "my-instance",
        ApplyImmediately: true,
      })
    ));

  it("is sent to update another instance", () =>
    pipe(
      { StorageType: "gp3" },
      updatePayload,
      get("StorageType"),
      assertEqual("gp3")
    ));

  it("is not compared for an instance of a cluster", () =>
    pipe(
      {
        target: { DBClusterIdentifier: "my-cluster", StorageType: "aurora" },
        live: { DBClusterIdentifier: "my-cluster", StorageType: "standard" },
      },
      isDifferent,
      assertEqual(false)
    ));

  it("is compared for another instance", () =>
    pipe(
      { target: { StorageType: "gp3" }, live: { StorageType: "gp2" } },
      isDifferent,
      assertEqual(true)
    ));

  it("is not in the generated code of an instance of a cluster", () =>
    pipe(
      {
        Engine: "aurora-mysql",
        DBClusterIdentifier: "my-cluster",
        StorageType: "aurora",
      },
      generateProperties,
      get("StorageType"),
      assertEqual(undefined)
    ));

  it("is in the generated code of another instance", () =>
    pipe(
      { Engine: "postgres", StorageType: "gp3" },
      generateProperties,
      get("StorageType"),
      assertEqual("gp3")
    ));
});

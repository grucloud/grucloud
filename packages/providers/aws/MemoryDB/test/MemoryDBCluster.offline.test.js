import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyTo, get, pipe } from "riocuru";
import { MemoryDBCluster } from "../MemoryDBCluster.js";

const createPayload = (payload) =>
  pipe({}, MemoryDBCluster, get("create.filterPayload"), applyTo(payload));

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// AWS returns "true" or "false", and wants a boolean
describe("MemoryDB::Cluster", () => {
  it("creates a cluster without data tiering", () =>
    pipe(
      { Name: "my-cluster", DataTiering: "false" },
      createPayload,
      assertEqual({ ClusterName: "my-cluster", DataTiering: false })
    ));

  it("creates a cluster with data tiering", () =>
    pipe(
      { Name: "my-cluster", DataTiering: "true" },
      createPayload,
      assertEqual({ ClusterName: "my-cluster", DataTiering: true })
    ));
});

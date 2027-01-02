import assert from "node:assert";
import { describe, it } from "node:test";
import { identity, pipe, tap } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { createCost } from "../../AwsCost.js";
import { ECSCluster } from "../ECSCluster.js";

const config = { region: "us-east-1", retryCount: 5, retryDelay: 1 };

const spec = { type: "Cluster", group: "ECS", groupType: "ECS::Cluster" };

const toLive = (status) => ({
  clusterName: "cluster",
  status,
  attachmentsStatus: "UPDATE_FAILED",
});

const endpoint = () => ({ createCluster: () => ({}) });

const create = ({ getById }) =>
  AwsClient({ spec, config })(endpoint).create({
    ...ECSCluster({ compare: () => identity, cost: createCost() }).create,
    configIsUp: config,
    getById: () => getById,
  })({
    name: "cluster",
    payload: { clusterName: "cluster" },
    lives: [],
    programOptions: {},
    resolvedDependencies: {},
    dependencies: () => ({}),
  });

// AWS gives the next status each time the cluster is read,
// returns the statuses which have not been read
const createCluster = pipe(
  (statuses) => ({ statuses: statuses.values() }),
  tap(({ statuses }) =>
    pipe({ getById: pipe(() => statuses.next().value, toLive) }, create)
  ),
  ({ statuses }) => [...statuses]
);

const assertDeepEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("ECSCluster", () => {
  it("create waits for the cluster to be active", () =>
    pipe(
      ["PROVISIONING", "PROVISIONING", "ACTIVE", "unread"],
      createCluster,
      assertDeepEqual(["unread"])
    ));

  it("create stops when the cluster has failed", () =>
    assert.rejects(() => createCluster(["PROVISIONING", "FAILED", "ACTIVE"]), {
      message: "UPDATE_FAILED",
    }));
});

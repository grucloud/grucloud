import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { eq, find, get, pipe } from "riocuru";
import DocDBElasticSpec from "../DocDBElasticSpec.js";

const TARGET = {
  adminUserName: "me",
  authType: "PLAIN_TEXT",
  clusterName: "my-cluster",
  shardCapacity: 2,
  shardCount: 2,
};

// The AWS Emulator does not return authType
const { authType, ...LIVE } = TARGET;

const findCluster = pipe(DocDBElasticSpec, find(eq(get("type"), "Cluster")));

const hasDiff = ({ target, live }) =>
  pipe(
    {},
    findCluster,
    ({ compare, propertiesDefault }) =>
      compare({
        target: { ...propertiesDefault, ...target },
        live,
        propertiesDefault,
        lives: {},
        config: {},
      }),
    get("hasDiff")
  );

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("DocDBElastic::Cluster", () => {
  it("is not updated when authType is not returned", () =>
    pipe({ target: TARGET, live: LIVE }, hasDiff, assertEqual(false)));

  // AWS never returns it
  it("is not updated because of the password", () =>
    pipe(
      { target: { ...TARGET, adminUserPassword: "my-secret" }, live: LIVE },
      hasDiff,
      assertEqual(false)
    ));

  it("is updated when the number of shards changes", () =>
    pipe(
      { target: { ...TARGET, shardCount: 4 }, live: LIVE },
      hasDiff,
      assertEqual(true)
    ));
});

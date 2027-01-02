import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { ElastiCacheReplicationGroup } from "../ElastiCacheReplicationGroup.js";
import { ElastiCacheUser } from "../ElastiCacheUser.js";

const cost = createCost();

const user = ElastiCacheUser({ cost });

const group = ElastiCacheReplicationGroup({ cost });

const PASSWORDS = ["password-of-a-test"];

const PAYLOAD = {
  UserId: "me",
  AuthenticationMode: { Type: "password" },
  Passwords: PASSWORDS,
};

const NESTED = {
  UserId: "me",
  AuthenticationMode: { Type: "password", Passwords: PASSWORDS },
};

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("ElastiCache", () => {
  it("creates a user with its passwords in the authentication mode", () =>
    pipe(PAYLOAD, user.create.filterPayload, assertEqual(NESTED)));

  it("updates a user the same way", () =>
    pipe({ payload: PAYLOAD }, user.update.filterParams, assertEqual(NESTED)));

  it("creates a user without a password", () =>
    pipe(
      { UserId: "me", AuthenticationMode: { Type: "iam" } },
      user.create.filterPayload,
      assertEqual({ UserId: "me", AuthenticationMode: { Type: "iam" } })
    ));

  // Required by AWS. A blank description is not in resources.js
  it("creates a replication group with a blank description", () =>
    pipe(
      { ReplicationGroupId: "g" },
      group.create.filterPayload,
      get("ReplicationGroupDescription"),
      assertEqual(" ")
    ));

  it("keeps the description of a replication group", () =>
    pipe(
      { ReplicationGroupDescription: "mine" },
      group.create.filterPayload,
      assertEqual({ ReplicationGroupDescription: "mine" })
    ));
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { setTimeout } from "node:timers/promises";
import { defaultsDeep, get, map, pipe, tap, reject } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { iamRolePreDestroy } from "../IAMRole.js";
import { IAMUser } from "../IAMUser.js";

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const lists = {
  listGroupsForUser: { Groups: [{ GroupName: "admin" }] },
  listAttachedUserPolicies: { AttachedPolicies: [{ PolicyArn: "arn:user" }] },
  listUserPolicies: { PolicyNames: ["inline-user"] },
  listAccessKeys: { AccessKeyMetadata: [{ AccessKeyId: "KEY1" }] },
  listInstanceProfilesForRole: { InstanceProfiles: [] },
  listAttachedRolePolicies: { AttachedPolicies: [{ PolicyArn: "arn:role" }] },
  listRolePolicies: { PolicyNames: ["inline-role"] },
  deleteLoginProfile: {},
};

const deletions = [
  "removeUserFromGroup",
  "detachUserPolicy",
  "deleteUserPolicy",
  "deleteAccessKey",
  "detachRolePolicy",
  "deleteRolePolicy",
];

// Slower than the lists, and recorded only when it is complete
const createDeletion =
  ({ calls, onDelete }) =>
  (method) => [
    method,
    pipe(
      tap(pipe(() => 20, setTimeout)),
      tap(onDelete),
      tap((params) => {
        calls[method] = params;
      })
    ),
  ];

const createEndpoint = ({ calls, onDelete }) =>
  pipe(
    deletions,
    map(createDeletion({ calls, onDelete })),
    Object.fromEntries,
    defaultsDeep(
      pipe(
        lists,
        map((response) => () => Promise.resolve(response))
      )
    ),
    (client) => () => client
  );

const cost = createCost();

const userPreDestroy = pipe({ cost }, IAMUser, get("destroy.preDestroy"));

// Resolves to the deletions which are complete when preDestroy ends
const run = ({ preDestroy, live, onDelete = () => undefined }) =>
  pipe(
    { calls: {} },
    tap(({ calls }) =>
      pipe({ calls, onDelete }, createEndpoint, (endpoint) =>
        preDestroy({ endpoint })(live)
      )
    ),
    get("calls")
  );

const user = { preDestroy: userPreDestroy, live: { UserName: "alice" } };
const role = { preDestroy: iamRolePreDestroy, live: { RoleName: "my-role" } };

// Rejects as the AWS SDK does
const failWith = (name) => () => pipe({ name, message: name }, reject);

describe("IAM destroy", () => {
  it("waits for the keys, policies and groups of a user", () =>
    pipe(
      user,
      run,
      assertEqual({
        removeUserFromGroup: { GroupName: "admin", UserName: "alice" },
        detachUserPolicy: { PolicyArn: "arn:user", UserName: "alice" },
        deleteUserPolicy: { PolicyName: "inline-user", UserName: "alice" },
        deleteAccessKey: { AccessKeyId: "KEY1", UserName: "alice" },
      })
    ));

  it("waits for the policies of a role", () =>
    pipe(
      role,
      run,
      assertEqual({
        detachRolePolicy: { PolicyArn: "arn:role", RoleName: "my-role" },
        deleteRolePolicy: { PolicyName: "inline-role", RoleName: "my-role" },
      })
    ));

  // Another resource or a previous destroy may have deleted them
  it("ignores what is already deleted", () =>
    pipe(
      [user, role],
      map((resource) =>
        run({ ...resource, onDelete: failWith("NoSuchEntityException") })
      ),
      assertEqual([{}, {}])
    ));

  it("reports the other errors of a user", () =>
    assert.rejects(run({ ...user, onDelete: failWith("AccessDenied") }), {
      name: "AccessDenied",
    }));

  it("reports the other errors of a role", () =>
    assert.rejects(run({ ...role, onDelete: failWith("AccessDenied") }), {
      name: "AccessDenied",
    }));
});

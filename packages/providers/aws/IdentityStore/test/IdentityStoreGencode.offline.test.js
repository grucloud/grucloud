import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { get, noop, pipe, tap } from "riocuru";
import { generateCode } from "../../gencodeTester.js";
import { readOmitted } from "../../omittedTester.js";
import { IdentityStoreGroup } from "../IdentityStoreGroup.js";
import { IdentityStoreGroupMembership } from "../IdentityStoreGroupMembership.js";
import createIdentityStore from "../IdentityStoreSpec.js";
import { IdentityStoreUser } from "../IdentityStoreUser.js";

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const toSpec = (spec) => ({
  omitPropertiesExtra: [],
  omitPropertiesDiff: [],
  propertiesDefaultArray: [],
  ...spec,
  ...readOmitted({ createSpecs: createIdentityStore, type: spec.type }),
  group: "IdentityStore",
  groupType: `IdentityStore::${spec.type}`,
  // The names come from the dependencies, there are none here
  findName: () => get("InstanceArn"),
  findId: () => get("InstanceArn"),
  inferName: () => () => "my-resource",
});

const generate = pipe(
  ({ createSpec, live }) => ({
    spec: toSpec(createSpec({})),
    lives: [{ ...live, ...setByAws, InstanceArn: "my-resource" }],
  }),
  generateCode,
  readCode
);

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

// Set by AWS, different each time the resource is created
const setByAws = {
  CreatedAt: 1798291528.95,
  CreatedBy: "AIDAEXAMPLE",
  UpdatedAt: 1798291528.95,
  UpdatedBy: "AIDAEXAMPLE",
};

const assertMatch = (regexp) => (code) => assert.match(code, regexp);

const assertNoMatch = (regexp) => (code) => assert.doesNotMatch(code, regexp);

const assertNotSetByAws = assertNoMatch(
  /CreatedAt|CreatedBy|UpdatedAt|UpdatedBy|Revision|Arn|UserStatus/
);

describe("IdentityStore gencode", () => {
  it("writes a user without the values set by AWS", (t) =>
    pipe(
      {
        createSpec: IdentityStoreUser,
        live: {
          UserName: "gctest",
          Revision: "1",
          UserArn: "arn:aws:identitystore:::user/1",
          UserStatus: "ENABLED",
        },
      },
      silence(t),
      generate,
      tap(assertNotSetByAws),
      assertMatch(/UserName: "gctest"/)
    ));

  it("writes a group without the values set by AWS", (t) =>
    pipe(
      {
        createSpec: IdentityStoreGroup,
        live: {
          DisplayName: "my-group",
          Revision: "1",
          GroupArn: "arn:aws:identitystore:::group/1",
        },
      },
      silence(t),
      generate,
      tap(assertNotSetByAws),
      assertMatch(/DisplayName: "my-group"/)
    ));

  it("writes a group membership without the values set by AWS", (t) =>
    pipe(
      {
        createSpec: IdentityStoreGroupMembership,
        live: { MembershipArn: "arn:aws:identitystore:::membership/1" },
      },
      silence(t),
      generate,
      tap(assertNotSetByAws),
      assertMatch(/type: "GroupMembership"/)
    ));
});

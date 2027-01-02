import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { ElastiCacheUser } from "../ElastiCacheUser.js";
import { ElastiCacheUserGroup } from "../ElastiCacheUserGroup.js";

const context = { cost: createCost() };

const USER = ElastiCacheUser(context);

const GROUP = ElastiCacheUserGroup(context);

const LIVES = [
  { definition: USER, live: { UserId: "default" }, expected: true },
  { definition: USER, live: { UserId: "default.iam-user" }, expected: true },
  {
    definition: GROUP,
    live: { UserGroupId: "default.iam-user-group" },
    expected: true,
  },
  // The name of a user can be "default" in several user groups
  {
    definition: USER,
    live: { UserId: "my-user", UserName: "default" },
    expected: false,
  },
  {
    definition: GROUP,
    live: { UserGroupId: "default-group" },
    expected: false,
  },
];

const testLive = ({ definition, live, expected }) =>
  it(`${definition.type} ${JSON.stringify(live)}: ${expected}`, () => {
    assert.equal(definition.cannotBeDeleted({})(live), expected);
    assert.equal(definition.managedByOther({})(live), expected);
  });

describe("the users and the groups that AWS creates", () =>
  pipe(LIVES, forEach(testLive)));

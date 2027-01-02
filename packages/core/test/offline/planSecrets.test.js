import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, identity, pipe, some, tap } from "riocuru";
import { compare } from "../../Common.js";
import { ResourceMaker } from "../../CoreResource.js";

const spec = {
  type: "Database",
  group: "Test",
  groupType: "Test::Database",
  compare: compare(),
  omitProperties: [],
  omitPropertiesExtra: [],
  propertiesDefault: {},
  environmentVariables: [{ path: "Password", suffix: "PASSWORD" }],
  displayResource: () => identity,
  resourceKey: get("name"),
};

const LIVE = { Name: "db", Size: 1, Password: "old-secret" };

const client = {
  spec,
  findId: () => get("Name"),
  findNamespaceFromTarget: () => "",
  displayNameResource: get("name"),
  configDefault: () => ({ Name: "db", Size: 2, Password: "new-secret" }),
};

const provider = {
  name: "test",
  config: {},
  getConfig: () => ({}),
  getClient: () => client,
  resources: () => [],
  getResourcesByType: () => [],
  lives: { getByName: () => () => ({ live: LIVE }), getByType: () => () => [] },
};

const assertHidden = (plan) =>
  assert.doesNotMatch(JSON.stringify(plan), /old-secret|new-secret/);

const assertChanges = ([{ action, diff }]) => {
  assert.equal(action, "UPDATE");
  assert(pipe(diff, get("jsonDiff"), some(get("added"))), "no change");
};

describe("the plan of an update", () => {
  it("has the changes, without the secrets", () =>
    pipe(
      { name: "db", spec, provider, programOptions: {} },
      ResourceMaker,
      (resource) =>
        resource.planUpsert({
          resource,
          lives: provider.lives,
          targetResources: [],
        }),
      tap(assertChanges),
      assertHidden
    ));
});

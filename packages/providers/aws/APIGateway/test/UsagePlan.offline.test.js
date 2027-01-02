import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { all, get, identity, map, noop, pick, pipe, tap } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { generateCode } from "../../gencodeTester.js";
import { UsagePlan } from "../UsagePlan.js";
import { createCost } from "../../AwsCost.js";

const spec = {
  ...UsagePlan({ cost: createCost(), compare: () => noop }),
  group: "APIGateway",
  groupType: "APIGateway::UsagePlan",
};

const plan = {
  id: "my-id",
  name: "my-plan",
  apiStages: [
    { apiId: "b", stage: "dev" },
    { apiId: "a", stage: "prod" },
    { apiId: "a", stage: "dev" },
  ],
};

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const RestApi = { groupType: "APIGateway::RestApi", type: "RestApi" };

const restApis = [
  { id: "a", name: "Users" },
  { id: "b", name: "Reports" },
];

const toRestApi = ({ id, name }) => ({
  ...RestApi,
  group: "APIGateway",
  id,
  name,
  live: { id, name },
});

const filterStages = (apiStages) =>
  pipe(
    { apiStages },
    spec.filterLive({
      lives: restApis.map(toRestApi),
      providerConfig: {
        region: "us-east-1",
        accountId: () => "123456789012",
        transformResourceName: () => identity,
      },
    }),
    get("apiStages"),
    // The code to write in resources.js
    map(({ apiId, stage }) => `${apiId()} ${stage}`)
  );

const { compare } = UsagePlan({
  cost: createCost(),
  compare: compareAws({ tagsKey: "tags", key: "key" }),
});

describe("UsagePlan", () => {
  it("compare ignores the order of the stages and does not change it", () =>
    pipe(
      plan,
      pick(["apiStages"]),
      all({
        target: identity,
        live: ({ apiStages }) => ({ apiStages: apiStages.toReversed() }),
        propertiesDefault: () => ({}),
      }),
      all({ before: structuredClone, input: identity, diff: compare }),
      ({ before, input, diff }) => {
        assert.equal(diff.hasDataDiff, false);
        assert.deepEqual(input, before);
      }
    ));

  // AWS gives other ids each time the APIs are created, and sorts by id.
  it("gencode sorts the stages by the name of the API, not by its id", () =>
    pipe(
      [
        { apiId: "a", stage: "Prod" },
        { apiId: "b", stage: "Prod" },
        { apiId: "b", stage: "Dev" },
      ],
      filterStages,
      (stages) => {
        assert.equal(stages.length, 3);
        assert.match(stages[0], /name:.Reports.* Dev$/);
        assert.match(stages[1], /name:.Reports.* Prod$/);
        assert.match(stages[2], /name:.Users.* Prod$/);
      }
    ));

  it("gencode always writes the stages in the same order", (t) =>
    pipe(
      { spec, lives: [plan] },
      tap(() => t.mock.method(console, "log", noop)),
      generateCode,
      readCode,
      (code) => {
        assert.match(
          code,
          /apiId: "a",\s+stage: "dev"[^]*apiId: "a",\s+stage: "prod"[^]*apiId: "b"/
        );
      }
    ));
});

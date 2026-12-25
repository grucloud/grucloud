import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { noop, pipe, tap } from "riocuru";
import { generateCode } from "../../gencodeTester.js";
import { UsagePlan } from "../UsagePlan.js";

const spec = {
  ...UsagePlan({ compare: () => noop }),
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

describe("UsagePlan", () => {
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

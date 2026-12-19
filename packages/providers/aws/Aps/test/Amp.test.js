import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Aps", async function () {
  it("AlertManagerDefinition", () =>
    pipe([
      () => ({
        groupType: "Aps::AlertManagerDefinition",
        livesNotFound: ({ config }) => [{ workspaceId: "idonotexist" }],
      }),
      awsResourceTest,
    ])());
  it("RuleGroupsNamespace", () =>
    pipe([
      () => ({
        groupType: "Aps::RuleGroupsNamespace",
        livesNotFound: ({ config }) => [
          { name: "123", workspaceId: "idonotexist" },
        ],
      }),
      awsResourceTest,
    ])());
  it("Workspace", () =>
    pipe([
      () => ({
        groupType: "Aps::Workspace",
        livesNotFound: ({ config }) => [{ workspaceId: "idonotexist" }],
      }),
      awsResourceTest,
    ])());
});

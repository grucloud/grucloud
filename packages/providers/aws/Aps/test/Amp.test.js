import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Aps", function () {
  it(
    "AlertManagerDefinition",
    pipe(
      () => ({
        groupType: "Aps::AlertManagerDefinition",
        livesNotFound: ({ config }) => [{ workspaceId: "idonotexist" }],
      }),
      awsResourceTest
    )
  );
  it(
    "RuleGroupsNamespace",
    pipe(
      () => ({
        groupType: "Aps::RuleGroupsNamespace",
        livesNotFound: ({ config }) => [
          { name: "123", workspaceId: "idonotexist" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Workspace",
    pipe(
      () => ({
        groupType: "Aps::Workspace",
        livesNotFound: ({ config }) => [{ workspaceId: "idonotexist" }],
      }),
      awsResourceTest
    )
  );
});

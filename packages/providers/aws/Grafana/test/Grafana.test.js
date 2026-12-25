import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Grafana", function () {
  it.skip(
    "RoleAssociation",
    pipe(
      () => ({
        groupType: "Grafana::RoleAssociation",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it(
    "Workspace",
    pipe(
      () => ({
        groupType: "Grafana::Workspace",
        livesNotFound: ({ config }) => [{ workspaceId: "g-1234567890" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "WorkspaceApiKey",
    pipe(
      () => ({
        groupType: "Grafana::WorkspaceApiKey",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "WorkspaceSamlConfiguration",
    pipe(
      () => ({
        groupType: "Grafana::WorkspaceSamlConfiguration",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
});

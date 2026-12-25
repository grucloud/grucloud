import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodeDeploy", function () {
  it(
    "Application",
    pipe(
      () => ({
        groupType: "CodeDeploy::Application",
        livesNotFound: ({ config }) => [{ applicationName: "my-project" }],
      }),
      awsResourceTest
    )
  );
  it(
    "DeploymentConfig",
    pipe(
      () => ({
        groupType: "CodeDeploy::DeploymentConfig",
        livesNotFound: ({ config }) => [{ deploymentConfigName: "aaaa" }],
      }),
      awsResourceTest
    )
  );
  it(
    "DeploymentGroup",
    pipe(
      () => ({
        groupType: "CodeDeploy::DeploymentGroup",
        livesNotFound: ({ config }) => [
          { applicationName: "my-app", deploymentGroupName: "aaaa" },
        ],
      }),
      awsResourceTest
    )
  );
});

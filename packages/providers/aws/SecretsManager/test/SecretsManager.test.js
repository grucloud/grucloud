import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SecretsManager", function () {
  it(
    "ResourcePolicy",
    pipe(
      () => ({
        groupType: "SecretsManager::ResourcePolicy",
        livesNotFound: ({ config }) => [{ Name: "s123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "Secret",
    pipe(
      () => ({
        groupType: "SecretsManager::Secret",
        livesNotFound: ({ config }) => [{ Name: "s123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "SecretRotation",
    pipe(
      () => ({
        groupType: "SecretsManager::SecretRotation",
        livesNotFound: ({ config }) => [{ SecretId: "my-secret" }],
      }),
      awsResourceTest
    )
  );
});

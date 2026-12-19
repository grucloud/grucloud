import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SecretsManager", async function () {
  it("ResourcePolicy", () =>
    pipe([
      () => ({
        groupType: "SecretsManager::ResourcePolicy",
        livesNotFound: ({ config }) => [{ Name: "s123" }],
      }),
      awsResourceTest,
    ])());
  it("Secret", () =>
    pipe([
      () => ({
        groupType: "SecretsManager::Secret",
        livesNotFound: ({ config }) => [{ Name: "s123" }],
      }),
      awsResourceTest,
    ])());
  it("SecretRotation", () =>
    pipe([
      () => ({
        groupType: "SecretsManager::SecretRotation",
        livesNotFound: ({ config }) => [{ SecretId: "my-secret" }],
      }),
      awsResourceTest,
    ])());
});

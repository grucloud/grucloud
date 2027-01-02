import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { configProviderDefault } from "@grucloud/core/Common.js";
import { CodeCommitRepository } from "../CodeCommitRepository.js";

const KEY = "arn:aws:kms:us-east-1:123456789012:key/my-key";
const kmsKey = { live: { Arn: KEY } };

const configDefault = (dependencies) =>
  CodeCommitRepository().configDefault({
    name: "my-repo",
    properties: { repositoryName: "my-repo" },
    dependencies,
    config: {
      ...configProviderDefault,
      providerName: "aws",
      stage: "dev",
      projectName: "test",
    },
  });

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("CodeCommit Repository", () => {
  it("is encrypted with the key it depends on", () =>
    pipe({ kmsKey }, configDefault, get("kmsKeyId"), assertEqual(KEY)));

  it("leaves the key to AWS without this dependency", () =>
    pipe({}, configDefault, get("kmsKeyId"), assertEqual(undefined)));
});

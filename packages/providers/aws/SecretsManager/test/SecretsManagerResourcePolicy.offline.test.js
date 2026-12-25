import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { assign, noop, pipe, tap } from "riocuru";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { generateCode } from "../../gencodeTester.js";
import { SecretsManagerResourcePolicy } from "../SecretsManagerResourcePolicy.js";

const spec = pipe(
  {},
  SecretsManagerResourcePolicy,
  assign({
    group: () => "SecretsManager",
    groupType: () => "SecretsManager::ResourcePolicy",
  }),
  createSpec({ config: { region: "us-east-1" } })
);

const POLICY = {
  ARN: "arn:aws:secretsmanager:us-east-1:123456789012:secret:my-secret-abc",
  Name: "my-secret",
  PolicyName: "default",
  ResourcePolicy: {
    Version: "2012-10-17",
    Statement: [
      {
        Sid: "Read",
        Effect: "Allow",
        Principal: "*",
        Action: "secretsmanager:GetSecretValue",
        Resource: "*",
      },
    ],
  },
};

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

const assertMatch = (expected) => (code) => assert.match(code, expected);

const assertNoMatch = (expected) => (code) =>
  assert.doesNotMatch(code, expected);

describe("SecretsManager::ResourcePolicy gencode", () => {
  it("does not write PolicyName, which cannot be set", (t) =>
    pipe(
      { spec, lives: [POLICY] },
      silence(t),
      generateCode,
      readCode,
      tap(assertMatch(/Sid: "Read"/)),
      assertNoMatch(/PolicyName/)
    ));
});

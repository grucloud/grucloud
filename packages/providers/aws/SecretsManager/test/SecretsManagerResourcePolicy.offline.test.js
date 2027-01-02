import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import {
  applyTo,
  assign,
  eq,
  get,
  noop,
  pipe,
  pluck,
  reject,
  switchCase,
  tap,
} from "riocuru";
import { createSpec } from "@grucloud/core/SpecDefault.js";
import { AwsClient } from "../../AwsClient.js";
import { generateCode } from "../../gencodeTester.js";
import { createCost } from "../../AwsCost.js";
import { SecretsManagerResourcePolicy } from "../SecretsManagerResourcePolicy.js";

const cost = createCost();

const spec = pipe(
  { cost },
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

const config = { region: "us-east-1" };

const SECRETS = [
  { name: "with-policy", live: { Name: "with-policy" } },
  { name: "without-policy", live: { Name: "without-policy" } },
];

// AWS returns the policy as text, and no ResourcePolicy when there is none
const RESPONSES = {
  "with-policy": {
    ARN: "arn:with-policy",
    Name: "with-policy",
    ResourcePolicy: JSON.stringify(POLICY.ResourcePolicy),
  },
  "without-policy": { ARN: "arn:without-policy", Name: "without-policy" },
};

const createClient = (getResourcePolicy) =>
  AwsClient({ spec, config })(() => ({ getResourcePolicy }));

const list = pipe(
  createClient,
  (client) => ({ client, config }),
  spec.getList,
  applyTo({ lives: { getByType: () => () => SECRETS }, config })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const respond = ({ SecretId }) => RESPONSES[SecretId];

const refuseOne = switchCase(
  eq(get("SecretId"), "without-policy"),
  () => reject(new Error("AccessDeniedException")),
  respond
);

describe("SecretsManager::ResourcePolicy list", () => {
  it(
    "skips the secrets without a policy",
    pipe(
      () => list(respond),
      tap(pipe(pluck("Name"), assertEqual(["with-policy"]))),
      get("[0].ResourcePolicy.Statement[0].Sid"),
      assertEqual("Read")
    )
  );

  it(
    "lists the other secrets when AWS refuses one",
    pipe(() => list(refuseOne), pluck("Name"), assertEqual(["with-policy"]))
  );
});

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

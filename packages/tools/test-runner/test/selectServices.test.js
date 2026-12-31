import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { all, pipe } from "riocuru";
import { selectServices } from "../selectServices.js";

const EXAMPLES = path.join(import.meta.dirname, "../../../../examples/aws");

const AWS = "packages/providers/aws";

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const CORE = ["IAM", "S3", "SNS", "SQS"];

describe("selectServices", () => {
  [
    {
      title: "a service",
      files: [`${AWS}/SQS/SQSQueue.js`],
      expected: ["SQS"],
    },
    {
      title: "a service whose examples have another case",
      files: [`${AWS}/DynamoDB/DynamoDBTable.js`],
      expected: ["DynamoDb"],
    },
    {
      title: "services whose examples have another name",
      files: [
        "CloudWatchEvents",
        "Cognito",
        "LexModelsV2",
        "Macie2",
        "Organisations",
        "RolesAnywhere",
        "Schemas",
      ].map((name) => `${AWS}/${name}/${name}Spec.js`),
      expected: [
        "CloudWatchEvent",
        "CognitoIdentity",
        "Lex",
        "Macie",
        "Organisation",
        "RoleEverywhere",
        "Schema",
      ],
    },
    { title: "core", files: ["packages/core/Retry.js"], expected: CORE },
    {
      title: "the shared code of the provider, and a service",
      files: [`${AWS}/AwsClient.js`, `${AWS}/ECR/ECRRepository.js`],
      expected: ["ECR", ...CORE],
    },
    {
      title: "nothing for the tests, the documentation and the other packages",
      files: [
        `${AWS}/SQS/test/SQS.test.js`,
        `${AWS}/test/updateOperations.offline.test.js`,
        `${AWS}/README.md`,
        "packages/core/test/offline/Retry.test.js",
        "packages/core/template/aws/package.json",
        "packages/providers/google/GoogleProvider.js",
        "README.md",
      ],
      expected: [],
    },
    {
      title: "nothing for a service without any example",
      files: [`${AWS}/Shield/ShieldProtection.js`],
      expected: [],
    },
  ].forEach(({ title, files, expected }) =>
    it(
      title,
      pipe(
        all({ files: () => files, directories: () => readdir(EXAMPLES) }),
        selectServices,
        assertEqual(expected)
      )
    )
  );
});

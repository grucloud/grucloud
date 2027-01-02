import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { createFetchPolicyDocument, omitEmptySids } from "../IAMCommon.js";
import { IAMGroupPolicy } from "../IAMGroupPolicy.js";
import { IAMPolicy } from "../IAMPolicy.js";
import { IAMRole, decorateRole } from "../IAMRole.js";
import { IAMUserPolicy } from "../IAMUserPolicy.js";
import { createCost } from "../../AwsCost.js";

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const Principal = { Service: "firehose.amazonaws.com" };

const S3 = { Principal, Effect: "Allow", Action: "s3:*", Resource: "*" };
const LOGS = { Principal, Effect: "Allow", Action: "logs:*", Resource: "*" };

const DOCUMENT = {
  Version: "2012-10-17",
  Statement: [
    { Sid: "", ...S3 },
    { Sid: "", ...LOGS },
    { Sid: "MySid", ...LOGS },
  ],
};

const DOCUMENT_CLEAN = {
  Version: "2012-10-17",
  Statement: [S3, LOGS, { Sid: "MySid", ...LOGS }],
};

const ENCODED = pipe(DOCUMENT, JSON.stringify, encodeURIComponent);

const config = {
  region: "us-east-1",
  nameKey: "Name",
  managedByKey: "gc-managed-by",
  managedByValue: "grucloud",
  stageTagKey: "gc-stage",
  createdByProviderKey: "gc-created-by-provider",
  projectNameKey: "gc-project-name",
  stage: "dev",
  providerName: "aws",
  projectName: "test",
  namespaceKey: "gc-namespace",
};
const client = { spec: {}, config };
const parent = { getField: () => "my-parent", config: {}, live: {} };

describe("IAM empty Sid", () => {
  it("removes it from one statement", () =>
    pipe(
      { Statement: { Sid: "", ...S3 } },
      omitEmptySids,
      assertEqual({ Statement: S3 })
    ));

  it("accepts a document without a statement", () =>
    assert.equal(omitEmptySids(undefined), undefined));

  it("does not send it with a policy", () =>
    pipe(
      {
        name: "p",
        properties: { PolicyDocument: DOCUMENT },
        dependencies: {},
        config,
      },
      IAMPolicy(client).configDefault,
      get("PolicyDocument"),
      assertEqual(DOCUMENT_CLEAN)
    ));

  it("does not send it with a role", () =>
    pipe(
      {
        name: "r",
        properties: {
          AssumeRolePolicyDocument: DOCUMENT,
          Policies: [{ PolicyName: "inline", PolicyDocument: DOCUMENT }],
        },
        dependencies: {},
        config,
      },
      IAMRole(client).configDefault,
      ({ AssumeRolePolicyDocument, Policies }) => {
        assert.deepEqual(AssumeRolePolicyDocument, DOCUMENT_CLEAN);
        assert.deepEqual(Policies, [
          { PolicyName: "inline", PolicyDocument: DOCUMENT_CLEAN },
        ]);
      }
    ));

  it("does not send it with the policy of a user or a group", () =>
    [
      IAMUserPolicy({ cost: createCost() }).configDefault({
        properties: { PolicyName: "p", PolicyDocument: DOCUMENT },
        dependencies: { user: parent },
      }),
      IAMGroupPolicy({ cost: createCost() }).configDefault({
        properties: { PolicyName: "p", PolicyDocument: DOCUMENT },
        dependencies: { group: parent },
      }),
    ].forEach(({ PolicyDocument }) =>
      assert.deepEqual(PolicyDocument, DOCUMENT_CLEAN)
    ));

  // The live resources are compared, and written by gencode
  it("is not in a live policy", () =>
    pipe(
      {
        PolicyArn: "arn",
        Versions: [{ IsDefaultVersion: true, VersionId: "v1" }],
      },
      createFetchPolicyDocument({
        iam: () => ({
          getPolicyVersion: () => ({ PolicyVersion: { Document: ENCODED } }),
        }),
      }),
      assertEqual(DOCUMENT_CLEAN)
    ));

  it("is not in a live role", () =>
    pipe(
      { RoleName: "r", AssumeRolePolicyDocument: ENCODED },
      decorateRole({
        endpoint: () => ({
          listRolePolicies: () => ({ PolicyNames: ["inline"] }),
          getRolePolicy: () => ({
            PolicyName: "inline",
            PolicyDocument: ENCODED,
          }),
          listAttachedRolePolicies: () => ({ AttachedPolicies: [] }),
          listInstanceProfilesForRole: () => ({ InstanceProfiles: [] }),
          listRoleTags: () => ({ Tags: [] }),
        }),
      }),
      ({ AssumeRolePolicyDocument, Policies }) => {
        assert.deepEqual(AssumeRolePolicyDocument, DOCUMENT_CLEAN);
        assert.deepEqual(Policies, [
          { PolicyName: "inline", PolicyDocument: DOCUMENT_CLEAN },
        ]);
      }
    ));

  it("is not in the live policy of a user or a group", () =>
    [
      IAMUserPolicy({ cost: createCost() }),
      IAMGroupPolicy({ cost: createCost() }),
    ].forEach(({ getById }) =>
      pipe(
        { PolicyDocument: ENCODED },
        getById.decorate({}),
        assertEqual({ PolicyDocument: DOCUMENT_CLEAN })
      )
    ));
});

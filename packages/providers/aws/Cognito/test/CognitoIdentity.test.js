import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CognitoIdentity", async function () {
  it("IdentityPool", () =>
    pipe([
      () => ({
        groupType: "Cognito::IdentityPool",
        livesNotFound: ({ config }) => [
          { IdentityPoolId: "us-east-1:64a8f1cb-e5e1-4d32-9405-ca6e7ff4ee4a" },
        ],
      }),
      awsResourceTest,
    ])());
  it.skip("IdentityPoolProviderPrincipalTag", () =>
    pipe([
      () => ({
        groupType: "Cognito::IdentityPoolProviderPrincipalTag",
        livesNotFound: ({ config }) => [
          { IdentityPoolId: "us-east-1:64a8f1cb-e5e1-4d32-9405-ca6e7ff4ee4a" },
        ],
      }),
      awsResourceTest,
    ])());
  it.skip("IdentityPoolRolesAttachments", () =>
    pipe([
      () => ({
        groupType: "Cognito::IdentityPoolRolesAttachments",
        livesNotFound: ({ config }) => [
          { IdentityPoolId: "us-east-1:64a8f1cb-e5e1-4d32-9405-ca6e7ff4ee4a" },
        ],
      }),
      awsResourceTest,
    ])());
});

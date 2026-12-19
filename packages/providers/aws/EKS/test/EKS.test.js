import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("EKS", async function () {
  it("Addon", () =>
    pipe([
      () => ({
        groupType: "EKS::Addon",
        livesNotFound: ({ config }) => [
          {
            addonName: "12345",
            clusterName: "c123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("Cluster", () =>
    pipe([
      () => ({
        groupType: "EKS::Cluster",
        livesNotFound: ({ config }) => [
          {
            name: "12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("FargateProfile", () =>
    pipe([
      () => ({
        groupType: "EKS::FargateProfile",
        livesNotFound: ({ config }) => [
          {
            fargateProfileName: "12345",
            clusterName: "c123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("IdentityProviderConfig", () =>
    pipe([
      () => ({
        groupType: "EKS::IdentityProviderConfig",
        livesNotFound: ({ config }) => [
          { clusterName: "c123", oidc: { identityProviderConfigName: "i123" } },
        ],
      }),
      awsResourceTest,
    ])());
  //
  it("NodeGroup", () =>
    pipe([
      () => ({
        groupType: "EKS::NodeGroup",
        livesNotFound: ({ config }) => [
          {
            clusterName: "mycluster",
            nodegroupName: "12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
});

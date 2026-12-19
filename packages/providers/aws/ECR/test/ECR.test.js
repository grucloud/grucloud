import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ECR", async function () {
  it("Registry", () =>
    pipe([
      () => ({
        groupType: "ECR::Registry",
        livesNotFound: ({ config }) => [{}],
        //TODO
        skipDelete: true,
        skipGetById: true,
        skipGetByName: true,
      }),
      awsResourceTest,
    ])());
  it("Repository", () =>
    pipe([
      () => ({
        groupType: "ECR::Repository",
        livesNotFound: ({ config }) => [{ repositoryName: "12345" }],
      }),
      awsResourceTest,
    ])());
});

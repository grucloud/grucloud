import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodeBuild", async function () {
  it("Project", () =>
    pipe([
      () => ({
        groupType: "CodeBuild::Project",
        livesNotFound: ({ config }) => [
          {
            name: "123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("ReportGroup", () =>
    pipe([
      () => ({
        groupType: "CodeBuild::ReportGroup",
        livesNotFound: ({ config }) => [
          {
            arn: `arn:${config.partition}:codebuild:${
              config.region
            }:${config.accountId()}:report-group/r123`,
          },
        ],
      }),
      awsResourceTest,
    ])());
  it.skip("ResourcePolicy", () =>
    pipe([
      () => ({
        groupType: "CodeBuild::ResourcePolicy",
        livesNotFound: ({ config }) => [
          {
            name: "123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it.skip("SourceCredential", () =>
    pipe([
      () => ({
        groupType: "CodeBuild::SourceCredential",
        livesNotFound: ({ config }) => [
          {
            name: "123",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it.skip("Webhook", () =>
    pipe([
      () => ({
        groupType: "CodeBuild::Webhook",
        livesNotFound: ({ config }) => [
          {
            name: "123",
          },
        ],
      }),
      awsResourceTest,
    ])());
});

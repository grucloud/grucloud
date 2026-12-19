import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodeCommit", async function () {
  it("ApprovalRuleTemplate", () =>
    pipe([
      () => ({
        groupType: "CodeCommit::ApprovalRuleTemplate",
        livesNotFound: ({ config }) => [{ approvalRuleTemplateName: "a123" }],
      }),
      awsResourceTest,
    ])());
  it("ApprovalRuleTemplateAssociation", () =>
    pipe([
      () => ({
        groupType: "CodeCommit::ApprovalRuleTemplateAssociation",
        livesNotFound: ({ config }) => [
          { approvalRuleTemplateName: "a123", repositoryName: "r123" },
        ],
      }),
      awsResourceTest,
    ])());
  it("Repository", () =>
    pipe([
      () => ({
        groupType: "CodeCommit::Repository",
        livesNotFound: ({ config }) => [{ repositoryName: "r123" }],
      }),
      awsResourceTest,
    ])());
  it("RepositoryTriggers", () =>
    pipe([
      () => ({
        groupType: "CodeCommit::RepositoryTriggers",
        livesNotFound: ({ config }) => [
          { repositoryName: "r123", triggers: [] },
        ],
      }),
      awsResourceTest,
    ])());
});

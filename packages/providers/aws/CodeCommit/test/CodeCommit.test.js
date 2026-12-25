import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodeCommit", function () {
  it(
    "ApprovalRuleTemplate",
    pipe(
      () => ({
        groupType: "CodeCommit::ApprovalRuleTemplate",
        livesNotFound: ({ config }) => [{ approvalRuleTemplateName: "a123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "ApprovalRuleTemplateAssociation",
    pipe(
      () => ({
        groupType: "CodeCommit::ApprovalRuleTemplateAssociation",
        livesNotFound: ({ config }) => [
          { approvalRuleTemplateName: "a123", repositoryName: "r123" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Repository",
    pipe(
      () => ({
        groupType: "CodeCommit::Repository",
        livesNotFound: ({ config }) => [{ repositoryName: "r123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "RepositoryTriggers",
    pipe(
      () => ({
        groupType: "CodeCommit::RepositoryTriggers",
        livesNotFound: ({ config }) => [
          { repositoryName: "r123", triggers: [] },
        ],
      }),
      awsResourceTest
    )
  );
});

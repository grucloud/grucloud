import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { CodeCommitApprovalRuleTemplate } from "./CodeCommitApprovalRuleTemplate.js";
import { CodeCommitApprovalRuleTemplateAssociation } from "./CodeCommitApprovalRuleTemplateAssociation.js";
import { CodeCommitRepository } from "./CodeCommitRepository.js";
import { CodeCommitRepositoryTriggers } from "./CodeCommitRepositoryTriggers.js";

const GROUP = "CodeCommit";

const tagsKey = "tags";

const compare = compareAws({
  tagsKey,
  key: "key",
});

export default pipe(
  () => [
    //
    CodeCommitApprovalRuleTemplate({}),
    CodeCommitApprovalRuleTemplateAssociation({}),
    CodeCommitRepository({ compare }),
    CodeCommitRepositoryTriggers({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

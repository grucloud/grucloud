import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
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

export default pipe([
  () => [
    //
    CodeCommitApprovalRuleTemplate({}),
    CodeCommitApprovalRuleTemplateAssociation({}),
    CodeCommitRepository({ compare }),
    CodeCommitRepositoryTriggers({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);

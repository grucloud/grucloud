import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

import { CodeGuruReviewerRepositoryAssociation } from "./CodeGuruReviewerRepositoryAssociation.js";

const GROUP = "CodeGuruReviewer";

const tagsKey = "Tags";

const compare = compareAws({
  tagsKey,
  key: "Key",
});

export default pipe([
  () => [
    //
    CodeGuruReviewerRepositoryAssociation({ compare }),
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

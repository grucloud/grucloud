import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

import { CodeGuruReviewerRepositoryAssociation } from "./CodeGuruReviewerRepositoryAssociation.js";

const GROUP = "CodeGuruReviewer";

const tagsKey = "Tags";

const compare = compareAws({
  tagsKey,
  key: "Key",
});

export default pipe(
  () => [
    //
    CodeGuruReviewerRepositoryAssociation({ compare }),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

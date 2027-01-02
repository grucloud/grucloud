import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { CodeBuildProject } from "./CodeBuildProject.js";
import { CodeBuildReportGroup } from "./CodeBuildReportGroup.js";

const GROUP = "CodeBuild";

const tagsKey = "tags";

const compare = compareAws({
  tagsKey,
  key: "key",
});

export default pipe(
  () => [
    //
    CodeBuildProject({ compare }),
    CodeBuildReportGroup({ compare }),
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

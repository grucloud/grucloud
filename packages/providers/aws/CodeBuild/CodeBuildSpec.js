import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { CodeBuildProject } from "./CodeBuildProject.js";
import { CodeBuildReportGroup } from "./CodeBuildReportGroup.js";

const GROUP = "CodeBuild";

const tagsKey = "tags";

const compare = compareAws({
  tagsKey,
  key: "key",
  getTargetTags: () => [],
  getLiveTags: () => [],
});

export default pipe([
  () => [
    //
    CodeBuildProject({ compare }),
    CodeBuildReportGroup({ compare }),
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

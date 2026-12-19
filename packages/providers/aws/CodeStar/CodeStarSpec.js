import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { CodeStarProject } from "./CodeStarProject.js";

const GROUP = "CodeStar";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    //
    CodeStarProject({}),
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

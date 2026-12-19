import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { CodeCatalystProject } from "./CodeCatalystProject.js";
import { CodeCatalystSpace } from "./CodeCatalystSpace.js";

const GROUP = "CodeCatalyst";

// TODO no tag yet
const tagsKey = "tags";

const compare = compareAws({
  tagsKey,
  key: "key",
});

export default pipe([
  () => [
    //
    CodeCatalystProject({ compare }),
    CodeCatalystSpace({ compare }),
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

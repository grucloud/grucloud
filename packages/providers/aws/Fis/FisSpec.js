import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Fis";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { FisExperimentTemplate } from "./FisExperimentTemplate.js";

export default pipe([
  () => [
    //
    FisExperimentTemplate({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);

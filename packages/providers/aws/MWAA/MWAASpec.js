import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "MWAA";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MWAAEnvironment } from "./MWAAEnvironment.js";

export default pipe([
  () => [
    //
    MWAAEnvironment({}),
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

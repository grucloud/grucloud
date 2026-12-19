import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "MSK";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MSKClusterV2 } from "./MSKClusterV2.js";
import { MSKConfiguration } from "./MSKConfiguration.js";

export default pipe([
  () => [
    //
    MSKConfiguration({}),
    MSKClusterV2({}),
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

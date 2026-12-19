import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap, get, omit } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { InternetMonitorMonitor } from "./InternetMonitorMonitor.js";

const GROUP = "InternetMonitor";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    //
    InternetMonitorMonitor({ compare }),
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

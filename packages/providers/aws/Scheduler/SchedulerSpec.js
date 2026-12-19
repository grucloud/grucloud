import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Scheduler";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { SchedulerSchedule } from "./SchedulerSchedule.js";
import { SchedulerScheduleGroup } from "./SchedulerScheduleGroup.js";

export default pipe([
  () => [
    //
    SchedulerSchedule({ compare }),
    SchedulerScheduleGroup({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);

import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

const GROUP = "Scheduler";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { SchedulerSchedule } from "./SchedulerSchedule.js";
import { SchedulerScheduleGroup } from "./SchedulerScheduleGroup.js";

export default pipe(
  () => [
    //
    SchedulerSchedule({ compare }),
    SchedulerScheduleGroup({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
        tagsKey,
      })
    )
  )
);

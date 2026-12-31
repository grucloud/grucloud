import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { CloudWatchCompositeAlarm } from "./CloudWatchCompositeAlarm.js";
import { CloudWatchDashboard } from "./CloudWatchDashboard.js";
import { CloudWatchMetricAlarm } from "./CloudWatchMetricAlarm.js";
import { CloudWatchMetricStream } from "./CloudWatchMetricStream.js";

const GROUP = "CloudWatch";

const compareCloudWatch = compareAws({});

export default pipe(
  () => [
    //
    CloudWatchCompositeAlarm({}),
    CloudWatchDashboard({}),
    CloudWatchMetricAlarm({}),
    CloudWatchMetricStream({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compareCloudWatch({}),
      })
    )
  )
);

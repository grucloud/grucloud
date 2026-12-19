import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { CloudWatchCompositeAlarm } from "./CloudWatchCompositeAlarm.js";
import { CloudWatchDashboard } from "./CloudWatchDashboard.js";
import { CloudWatchMetricAlarm } from "./CloudWatchMetricAlarm.js";
import { CloudWatchMetricStream } from "./CloudWatchMetricStream.js";

const GROUP = "CloudWatch";

const compareCloudWatch = compareAws({});

export default pipe([
  () => [
    //
    CloudWatchCompositeAlarm({}),
    CloudWatchDashboard({}),
    CloudWatchMetricAlarm({}),
    CloudWatchMetricStream({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compareCloudWatch({}),
      }),
    ])
  ),
]);

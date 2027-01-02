import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { CloudWatchCompositeAlarm } from "./CloudWatchCompositeAlarm.js";
import { CloudWatchDashboard } from "./CloudWatchDashboard.js";
import { CloudWatchMetricAlarm } from "./CloudWatchMetricAlarm.js";
import { CloudWatchMetricStream } from "./CloudWatchMetricStream.js";

const GROUP = "CloudWatch";

const compare = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    CloudWatchCompositeAlarm,
    CloudWatchDashboard,
    CloudWatchMetricAlarm,
    CloudWatchMetricStream,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);

import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

import { CloudWatchLogsDestination } from "./CloudWatchLogsDestination.js";
import { CloudWatchLogsDestinationPolicy } from "./CloudWatchLogsDestinationPolicy.js";
import { CloudWatchLogsLogGroup } from "./CloudWatchLogsLogGroup.js";
import { CloudWatchLogsMetricFilter } from "./CloudWatchLogsMetricFilter.js";
import { CloudWatchLogsStream } from "./CloudWatchLogsStream.js";
import { CloudWatchLogsResourcePolicy } from "./CloudWatchLogsResourcePolicy.js";
import { CloudWatchLogsQueryDefinition } from "./CloudWatchLogsQueryDefinition.js";
import { CloudWatchLogsSubscriptionFilter } from "./CloudWatchLogsSubscriptionFilter.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchLogs.html
const GROUP = "CloudWatchLogs";
const tagsKey = "tags";

const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    CloudWatchLogsDestination({ compare }),
    CloudWatchLogsDestinationPolicy({ compare }),
    CloudWatchLogsLogGroup({ compare }),
    CloudWatchLogsMetricFilter({ compare }),
    CloudWatchLogsQueryDefinition({ compare }),
    CloudWatchLogsResourcePolicy({ compare }),
    CloudWatchLogsStream({ compare }),
    CloudWatchLogsSubscriptionFilter({ compare }),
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

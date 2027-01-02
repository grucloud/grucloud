import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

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

export default pipe(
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
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

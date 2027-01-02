import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService } from "../AwsService.js";

import { SQSQueue } from "./SQSQueue.js";
import { SQSQueueRedriveAllowPolicy } from "./SQSQueueRedriveAllowPolicy.js";

import { SQSQueueRedrivePolicy } from "./SQSQueueRedrivePolicy.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SQS.html
const GROUP = "SQS";
const tagsKey = "tags";

const compareSQS = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    SQSQueue({}),
    SQSQueueRedriveAllowPolicy({}),
    SQSQueueRedrivePolicy({}),
  ],

  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compareSQS({}),
        cost: free,
      })
    )
  )
);

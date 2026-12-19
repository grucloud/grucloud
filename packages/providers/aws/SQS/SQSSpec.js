import assert from "node:assert";
import rubico from "rubico";
const { pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { SQSQueue } from "./SQSQueue.js";
import { SQSQueueRedriveAllowPolicy } from "./SQSQueueRedriveAllowPolicy.js";

import { SQSQueueRedrivePolicy } from "./SQSQueueRedrivePolicy.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SQS.html
const GROUP = "SQS";
const tagsKey = "tags";

const compareSQS = compareAws({ tagsKey, key: "Key" });

export default pipe([
  () => [
    SQSQueue({}),
    SQSQueueRedriveAllowPolicy({}),
    SQSQueueRedrivePolicy({}),
  ],

  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compareSQS({}),
      }),
    ])
  ),
]);

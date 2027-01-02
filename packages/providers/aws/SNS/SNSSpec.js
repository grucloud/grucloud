import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService } from "../AwsService.js";

import { SNSPlatformApplication } from "./SNSPlatformApplication.js";
import { SNSTopic } from "./SNSTopic.js";
import { SNSSubscription } from "./SNSSubscription.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SNS.html
const GROUP = "SNS";

const compare = compareAws({});

export default pipe(
  () => [
    //
    SNSPlatformApplication({}),
    SNSTopic({ compare }),
    SNSSubscription({ compare }),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

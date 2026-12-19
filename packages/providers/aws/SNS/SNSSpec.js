import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { SNSPlatformApplication } from "./SNSPlatformApplication.js";
import { SNSTopic } from "./SNSTopic.js";
import { SNSSubscription } from "./SNSSubscription.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SNS.html
const GROUP = "SNS";

const compare = compareAws({});

export default pipe([
  () => [
    //
    SNSPlatformApplication({}),
    SNSTopic({ compare }),
    SNSSubscription({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);

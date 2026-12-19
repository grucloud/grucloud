import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, omit, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, unless, callProp } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws, isOurMinion } from "../AwsCommon.js";

import { CloudWatchEventConnection } from "./CloudWatchEventConnection.js";
import { CloudWatchEventBus } from "./CloudWatchEventBus.js";
import { CloudWatchEventRule } from "./CloudWatchEventRule.js";
import { CloudWatchEventTarget } from "./CloudWatchEventTarget.js";
import { CloudWatchEventApiDestination } from "./CloudWatchEventApiDestination.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchEvents.html
const GROUP = "CloudWatchEvents";
const compare = compareAws({});

export default pipe([
  () => [
    CloudWatchEventApiDestination({ compare }),
    CloudWatchEventConnection({ compare }),
    CloudWatchEventBus({ compare }),
    CloudWatchEventRule({ compare }),
    CloudWatchEventTarget({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        isOurMinion,
      }),
    ])
  ),
]);

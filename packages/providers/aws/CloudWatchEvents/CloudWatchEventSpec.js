import assert from "node:assert";
import {
  callProp,
  defaultsDeep,
  get,
  map,
  omit,
  pipe,
  tap,
  unless,
} from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws, isOurMinion } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { CloudWatchEventConnection } from "./CloudWatchEventConnection.js";
import { CloudWatchEventBus } from "./CloudWatchEventBus.js";
import { CloudWatchEventRule } from "./CloudWatchEventRule.js";
import { CloudWatchEventTarget } from "./CloudWatchEventTarget.js";
import { CloudWatchEventApiDestination } from "./CloudWatchEventApiDestination.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchEvents.html
const GROUP = "CloudWatchEvents";
const compare = compareAws({});

export default pipe(
  () => [
    CloudWatchEventApiDestination({ compare }),
    CloudWatchEventConnection({ compare }),
    CloudWatchEventBus({ compare }),
    CloudWatchEventRule({ compare }),
    CloudWatchEventTarget({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
        isOurMinion,
      })
    )
  )
);

import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { AutoScalingAttachment } from "./AutoScalingAttachment.js";
import { AutoScalingAutoScalingGroup } from "./AutoScalingAutoScalingGroup.js";
import { AutoScalingLaunchConfiguration } from "./AutoScalingLaunchConfiguration.js";
import { AutoScalingNotification } from "./AutoScalingNotification.js";
import { AutoScalingPolicy } from "./AutoScalingPolicy.js";
import { AutoScalingScheduledAction } from "./AutoScalingScheduledAction.js";
//const { AutoScalingWarmPool } = require("./AutoScalingWarmPool");

const GROUP = "AutoScaling";

import { compare } from "./AutoScalingCommon.js";

export default pipe(
  () => [
    AutoScalingAttachment({}),
    AutoScalingAutoScalingGroup({}),
    AutoScalingLaunchConfiguration({}),
    AutoScalingNotification({}),
    AutoScalingPolicy({}),
    AutoScalingScheduledAction({}),
    //AutoScalingWarmPool({})
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}) })
    )
  )
);

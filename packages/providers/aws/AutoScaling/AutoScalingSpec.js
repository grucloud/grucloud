import assert from "node:assert";
import rubico from "rubico";
const { pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { AutoScalingAttachment } from "./AutoScalingAttachment.js";
import { AutoScalingAutoScalingGroup } from "./AutoScalingAutoScalingGroup.js";
import { AutoScalingLaunchConfiguration } from "./AutoScalingLaunchConfiguration.js";
import { AutoScalingNotification } from "./AutoScalingNotification.js";
import { AutoScalingPolicy } from "./AutoScalingPolicy.js";
import { AutoScalingScheduledAction } from "./AutoScalingScheduledAction.js";
//const { AutoScalingWarmPool } = require("./AutoScalingWarmPool");

const GROUP = "AutoScaling";

import { compare } from "./AutoScalingCommon.js";

export default pipe([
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
    pipe([
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}) }),
    ])
  ),
]);

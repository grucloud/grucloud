import assert from "node:assert";
import path from "node:path";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createCost } from "../AwsCost.js";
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

// The instances and the volumes are the ones of EC2.
const cost = createCost(path.join(import.meta.dirname, "../EC2"));

export default pipe(
  () => ({ cost }),
  all([
    AutoScalingAttachment,
    AutoScalingAutoScalingGroup,
    AutoScalingLaunchConfiguration,
    AutoScalingNotification,
    AutoScalingPolicy,
    AutoScalingScheduledAction,
    //AutoScalingWarmPool
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}) })
    )
  )
);

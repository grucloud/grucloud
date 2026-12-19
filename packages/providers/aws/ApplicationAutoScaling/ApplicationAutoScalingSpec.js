import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { ApplicationAutoScalingPolicy } from "./ApplicationAutoScalingPolicy.js";

import { ApplicationAutoScalingTarget } from "./ApplicationAutoScalingTarget.js";

const GROUP = "ApplicationAutoScaling";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    //
    ApplicationAutoScalingPolicy({}),
    ApplicationAutoScalingTarget({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);

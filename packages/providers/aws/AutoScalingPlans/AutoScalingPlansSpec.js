import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "AutoScalingPlans";

const compare = compareAws({});

import { AutoScalingPlansScalingPlan } from "./AutoScalingPlansScalingPlan.js";

export default pipe([
  () => [
    //
    AutoScalingPlansScalingPlan({}),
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

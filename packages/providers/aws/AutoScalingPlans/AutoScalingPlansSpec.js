import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "AutoScalingPlans";

const compare = compareAws({});

import { AutoScalingPlansScalingPlan } from "./AutoScalingPlansScalingPlan.js";

export default pipe(
  () => [
    //
    AutoScalingPlansScalingPlan({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);

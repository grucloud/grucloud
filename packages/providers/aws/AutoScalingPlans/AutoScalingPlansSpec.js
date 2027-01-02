import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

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
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

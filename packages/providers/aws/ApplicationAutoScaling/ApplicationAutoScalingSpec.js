import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { ApplicationAutoScalingPolicy } from "./ApplicationAutoScalingPolicy.js";

import { ApplicationAutoScalingTarget } from "./ApplicationAutoScalingTarget.js";

const GROUP = "ApplicationAutoScaling";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    ApplicationAutoScalingPolicy({}),
    ApplicationAutoScalingTarget({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
        tagsKey,
      })
    )
  )
);

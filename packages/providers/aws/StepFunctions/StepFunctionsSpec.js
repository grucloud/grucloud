import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { isOurMinion, compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { StepFunctionsActivity } from "./StepFunctionsActivity.js";
import { StepFunctionsStateMachine } from "./StepFunctionsStateMachine.js";

const GROUP = "StepFunctions";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    //
    StepFunctionsActivity({}),
    StepFunctionsStateMachine({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        isOurMinion,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

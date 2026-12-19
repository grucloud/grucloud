import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { isOurMinion, compareAws } from "../AwsCommon.js";
import { StepFunctionsActivity } from "./StepFunctionsActivity.js";
import { StepFunctionsStateMachine } from "./StepFunctionsStateMachine.js";

const GROUP = "StepFunctions";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    //
    StepFunctionsActivity({}),
    StepFunctionsStateMachine({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        isOurMinion,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);

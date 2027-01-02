import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService } from "../AwsService.js";

import { ControlTowerControl } from "./ControlTowerControl.js";

const GROUP = "ControlTower";
const tagsKey = "tags";
const compareControlTower = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    ControlTowerControl({}),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      tagsKey,
      compare: compareControlTower({}),
      cost: free,
    })
  )
);

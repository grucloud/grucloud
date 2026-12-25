import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

import { ControlTowerControl } from "./ControlTowerControl.js";

const GROUP = "ControlTower";
const compareControlTower = compareAws({});

export default pipe(
  () => [
    //
    ControlTowerControl({}),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compareControlTower({}),
    })
  )
);

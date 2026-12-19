import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

import { ControlTowerControl } from "./ControlTowerControl.js";

const GROUP = "ControlTower";
const compareControlTower = compareAws({});

export default pipe([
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
  ),
]);

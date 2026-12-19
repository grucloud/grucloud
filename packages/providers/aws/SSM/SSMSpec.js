import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

import { SSMActivation } from "./SSMActivation.js";
import { SSMAssociation } from "./SSMAssociation.js";
import { SSMDocument } from "./SSMDocument.js";
import { SSMMaintenanceWindow } from "./SSMMaintenanceWindow.js";
import { SSMMaintenanceWindowTarget } from "./SSMMaintenanceWindowTarget.js";
import { SSMMaintenanceWindowTask } from "./SSMMaintenanceWindowTask.js";
import { SSMPatchBaseline } from "./SSMPatchBaseline.js";
import { SSMParameter } from "./SSMParameter.js";
import { SSMResourceDataSync } from "./SSMResourceDataSync.js";
import { SSMServiceSetting } from "./SSMServiceSetting.js";

const GROUP = "SSM";
const compareSSM = compareAws({});

export default pipe([
  () => [
    SSMActivation({}),
    SSMAssociation({}),
    SSMDocument({}),
    SSMMaintenanceWindow({}),
    SSMMaintenanceWindowTarget({}),
    SSMMaintenanceWindowTask({}),
    SSMParameter({}),
    SSMPatchBaseline({}),
    SSMResourceDataSync({}),
    SSMServiceSetting({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compareSSM({}) }),
    ])
  ),
]);

import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { SSMActivation } from "./SSMActivation.js";
import { SSMAssociation } from "./SSMAssociation.js";
import { SSMDocument } from "./SSMDocument.js";
import { SSMMaintenanceWindow } from "./SSMMaintenanceWindow.js";
import { SSMMaintenanceWindowTarget } from "./SSMMaintenanceWindowTarget.js";
import { SSMMaintenanceWindowTask } from "./SSMMaintenanceWindowTask.js";
import { SSMPatchBaseline } from "./SSMPatchBaseline.js";
import { SSMParameter } from "./SSMParameter.js";
import { SSMResourceDataSync as resourceDataItem } from "./SSMResourceDataSync.js";
import { SSMServiceSetting } from "./SSMServiceSetting.js";

const GROUP = "SSM";
const compareSSM = compareAws({});

export default pipe(
  () => [
    SSMActivation({}),
    SSMAssociation({}),
    SSMDocument({}),
    SSMMaintenanceWindow({}),
    SSMMaintenanceWindowTarget({}),
    SSMMaintenanceWindowTask({}),
    SSMParameter({}),
    SSMPatchBaseline({}),
    resourceDataItem({}),
    SSMServiceSetting({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compareSSM({}) })
    )
  )
);

import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { BackupBackupPlan } from "./BackupBackupPlan.js";
import { BackupBackupSelection } from "./BackupBackupSelection.js";
import { BackupBackupVault } from "./BackupBackupVault.js";
import { BackupBackupVaultLockConfiguration } from "./BackupBackupVaultLockConfiguration.js";
import { BackupBackupVaultNotification } from "./BackupBackupVaultNotification.js";
import { BackupBackupVaultPolicy } from "./BackupBackupVaultPolicy.js";
import { BackupFramework } from "./BackupFramework.js";
import { BackupGlobalSettings } from "./BackupGlobalSettings.js";
import { BackupRegionSettings } from "./BackupRegionSettings.js";
import { BackupReportPlan } from "./BackupReportPlan.js";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    BackupBackupPlan,
    BackupBackupSelection,
    BackupBackupVault,
    BackupBackupVaultLockConfiguration,
    BackupBackupVaultNotification,
    BackupBackupVaultPolicy,
    BackupFramework,
    BackupGlobalSettings,
    BackupRegionSettings,
    BackupRegionSettings,
    BackupReportPlan,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: "Backup",
        compare: compare({}),
        tagsKey,
      })
    )
  )
);

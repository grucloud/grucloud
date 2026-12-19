import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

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

export default pipe([
  () => [
    BackupBackupPlan({}),
    BackupBackupSelection({}),
    BackupBackupVault({}),
    BackupBackupVaultLockConfiguration({}),
    BackupBackupVaultNotification({}),
    BackupBackupVaultPolicy({}),
    BackupFramework({}),
    BackupGlobalSettings({}),
    BackupRegionSettings({}),
    BackupRegionSettings({}),
    BackupReportPlan({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: "Backup",
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);

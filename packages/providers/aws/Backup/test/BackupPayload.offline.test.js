import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { createCost } from "../../AwsCost.js";
import { BackupBackupVault } from "../BackupBackupVault.js";
import { BackupFramework } from "../BackupFramework.js";
import { BackupReportPlan } from "../BackupReportPlan.js";

const context = { compare: compareAws({}), cost: createCost() };

const Tags = { Name: "my-name" };

// AWS names the tags after the resource
const TAGS = [
  { definition: BackupBackupVault(context), field: "BackupVaultTags" },
  { definition: BackupFramework(context), field: "FrameworkTags" },
  { definition: BackupReportPlan(context), field: "ReportPlanTags" },
];

const testTags = ({ definition: { type, create }, field }) =>
  it(`${type} sends its tags in ${field}`, () =>
    assert.deepEqual(create.filterPayload({ Description: "mine", Tags }), {
      Description: "mine",
      [field]: Tags,
    }));

describe("the payloads of Backup", () => pipe(TAGS, forEach(testTags)));

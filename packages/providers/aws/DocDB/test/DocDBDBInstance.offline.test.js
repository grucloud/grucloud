import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { DocDBDBInstance } from "../DocDBDBInstance.js";

const spec = { compare: compareAws({})({}), ...DocDBDBInstance() };

const hasDiff = ({ target, live }) =>
  pipe({ ...spec, target, live }, spec.compare, get("hasDataDiff"));

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("DocDB DBInstance", () => {
  // They belong to the cluster, an instance cannot be created with them
  it("ignores the properties of its cluster", () =>
    pipe(
      {
        target: {
          PreferredBackupWindow: "00:00-00:30",
          StorageEncrypted: true,
          BackupRetentionPeriod: 1,
        },
        live: {
          PreferredBackupWindow: "07:00-07:30",
          StorageEncrypted: false,
          BackupRetentionPeriod: 5,
          EnabledCloudwatchLogsExports: [],
        },
      },
      hasDiff,
      assertEqual(false)
    ));

  it("finds another class of instance", () =>
    pipe(
      {
        target: { DBInstanceClass: "db.r5.large" },
        live: { DBInstanceClass: "db.t4g.medium" },
      },
      hasDiff,
      assertEqual(true)
    ));
});

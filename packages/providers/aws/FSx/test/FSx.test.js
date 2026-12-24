import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("FSx", function () {
  it(
    "Backup",
    pipe(
      () => ({
        groupType: "FSx::Backup",
        livesNotFound: ({ config }) => [{ BackupId: "backup-12345678" }],
      }),
      awsResourceTest
    )
  );
  it(
    "DataRepositoryAssociation",
    pipe(
      () => ({
        groupType: "FSx::DataRepositoryAssociation",
        livesNotFound: ({ config }) => [{ AssociationId: "dra-1234567890" }],
      }),
      awsResourceTest
    )
  );
  it(
    "FileCache",
    pipe(
      () => ({
        groupType: "FSx::FileCache",
        livesNotFound: ({ config }) => [{ FileCacheId: "fc-12345678" }],
      }),
      awsResourceTest
    )
  );

  it(
    "Snapshot",
    pipe(
      () => ({
        groupType: "FSx::Snapshot",
        livesNotFound: ({ config }) => [
          { SnapshotId: "fsvolsnap-0123456789abcdef0" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Volume",
    pipe(
      () => ({
        groupType: "FSx::Volume",
        livesNotFound: ({ config }) => [
          { VolumeId: "fsvol-0337c80125f855f55" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "FileSystem",
    pipe(
      () => ({
        groupType: "FSx::FileSystem",
        livesNotFound: ({ config }) => [{ FileSystemId: "fs-012345678901" }],
      }),
      awsResourceTest
    )
  );
});

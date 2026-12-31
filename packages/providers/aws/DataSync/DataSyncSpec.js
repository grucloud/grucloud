import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DataSync.html

import { DataSyncLocationEfs } from "./DataSyncLocationEfs.js";
import { DataSyncLocationFsxLustre } from "./DataSyncLocationFsxLustre.js";
import { DataSyncLocationFsxOpenZfs } from "./DataSyncLocationFsxOpenZfs.js";
import { DataSyncLocationFsxWindows } from "./DataSyncLocationFsxWindows.js";
import { DataSyncLocationS3 } from "./DataSyncLocationS3.js";
import { DataSyncTask } from "./DataSyncTask.js";

const GROUP = "DataSync";

const compare = compareAws({});

export default pipe(
  () => [
    DataSyncLocationEfs({}),
    DataSyncLocationFsxLustre({}),
    DataSyncLocationFsxOpenZfs({}),
    DataSyncLocationFsxWindows({ compare }),
    DataSyncLocationS3({}),
    DataSyncTask({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);

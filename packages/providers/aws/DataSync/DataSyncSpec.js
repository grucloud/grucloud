import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DataSync.html

import { DataSyncLocationEfs } from "./DataSyncLocationEfs.js";
import { DataSyncLocationFsxLustre } from "./DataSyncLocationFsxLustre.js";
import { DataSyncLocationFsxOpenZfs } from "./DataSyncLocationFsxOpenZfs.js";
import { DataSyncLocationFsxWindows } from "./DataSyncLocationFsxWindows.js";
import { DataSyncLocationS3 } from "./DataSyncLocationS3.js";
import { DataSyncTask } from "./DataSyncTask.js";

const GROUP = "DataSync";

const compare = compareAws({});

export default pipe([
  () => [
    DataSyncLocationEfs({}),
    DataSyncLocationFsxLustre({}),
    DataSyncLocationFsxOpenZfs({}),
    DataSyncLocationFsxWindows({ compare }),
    DataSyncLocationS3({}),
    DataSyncTask({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);

import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { EFSFileSystem } from "./EFSFileSystem.js";
import { EFSFileSystemPolicy } from "./EFSFileSystemPolicy.js";
import { EFSAccessPoint } from "./EFSAccessPoint.js";
import { EFSMountTarget } from "./EFSMountTarget.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EFS.html
const GROUP = "EFS";

const compare = compareAws({});

export default pipe([
  () => [
    EFSFileSystem({ compare }),
    EFSFileSystemPolicy({ compare }),
    EFSAccessPoint({ compare }),
    EFSMountTarget({ compare }),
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

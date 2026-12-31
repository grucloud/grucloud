import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { EFSFileSystem } from "./EFSFileSystem.js";
import { EFSFileSystemPolicy } from "./EFSFileSystemPolicy.js";
import { EFSAccessPoint } from "./EFSAccessPoint.js";
import { EFSMountTarget } from "./EFSMountTarget.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EFS.html
const GROUP = "EFS";

const compare = compareAws({});

export default pipe(
  () => [
    EFSFileSystem({ compare }),
    EFSFileSystemPolicy({ compare }),
    EFSAccessPoint({ compare }),
    EFSMountTarget({ compare }),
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

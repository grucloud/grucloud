import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { EFSFileSystem } from "./EFSFileSystem.js";
import { EFSFileSystemPolicy } from "./EFSFileSystemPolicy.js";
import { EFSAccessPoint } from "./EFSAccessPoint.js";
import { EFSMountTarget } from "./EFSMountTarget.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EFS.html
const GROUP = "EFS";

const compare = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([EFSFileSystem, EFSFileSystemPolicy, EFSAccessPoint, EFSMountTarget]),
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

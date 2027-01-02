import assert from "node:assert";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";
import { createCost } from "../AwsCost.js";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html

import { FSxBackup } from "./FSxBackup.js";
import { FSxFileCache } from "./FSxFileCache.js";
import { FSxDataRepositoryAssociation } from "./FSxDataRepositoryAssociation.js";
import { FSxFileSystem } from "./FSxFileSystem.js";
import { FSxSnapshot } from "./FSxSnapshot.js";
import { FSxStorageVirtualMachine } from "./FSxStorageVirtualMachine.js";
import { FSxVolume } from "./FSxVolume.js";

const GROUP = "FSx";
const compare = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ cost }),
  all([
    FSxBackup,
    FSxDataRepositoryAssociation,
    FSxFileCache,
    FSxFileSystem,
    FSxSnapshot,
    FSxStorageVirtualMachine,
    FSxVolume,
  ]),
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

import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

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

export default pipe([
  () => [
    FSxBackup({}),
    FSxDataRepositoryAssociation({}),
    FSxFileCache({}),
    FSxFileSystem({}),
    FSxSnapshot({}),
    FSxStorageVirtualMachine({}),
    FSxVolume({}),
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

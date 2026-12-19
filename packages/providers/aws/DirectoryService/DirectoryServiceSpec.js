import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectoryService.html

import { DirectoryServiceConditionalForwarder } from "./DirectoryServiceConditionalForwarder.js";
import { DirectoryServiceDirectory } from "./DirectoryServiceDirectory.js";
// const {
//   DirectoryServiceLogSubscription,
// } = require("./DirectoryServiceLogSubscription");
import { DirectoryServiceRegion } from "./DirectoryServiceRegion.js";
import { DirectoryServiceSharedDirectory } from "./DirectoryServiceSharedDirectory.js";
//const { DirectoryServiceSharedDirectoryAccepter } = require("./DirectoryServiceSharedDirectoryAccepter");

import { DirectoryServiceTrust } from "./DirectoryServiceTrust.js";

const GROUP = "DirectoryService";

const compare = compareAws({});

export default pipe([
  () => [
    DirectoryServiceConditionalForwarder({}),
    DirectoryServiceDirectory({ compare }),
    // DirectoryServiceLogSubscription({})
    DirectoryServiceRegion({}),
    DirectoryServiceSharedDirectory({}),
    DirectoryServiceTrust({}),
    // DirectoryServiceSharedDirectoryAccepter({})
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

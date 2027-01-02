import assert from "node:assert";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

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
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    DirectoryServiceConditionalForwarder,
    DirectoryServiceDirectory,
    // DirectoryServiceLogSubscription({})
    DirectoryServiceRegion,
    DirectoryServiceSharedDirectory,
    DirectoryServiceTrust,
    // DirectoryServiceSharedDirectoryAccepter({})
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

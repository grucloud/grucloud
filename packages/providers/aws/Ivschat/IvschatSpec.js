import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IVS.html

import { IvschatRoom } from "./IvschatRoom.js";
import { IvschatLoggingConfiguration } from "./IvschatLoggingConfiguration.js";

const GROUP = "Ivschat";
const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    //
    IvschatRoom({}),
    IvschatLoggingConfiguration({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

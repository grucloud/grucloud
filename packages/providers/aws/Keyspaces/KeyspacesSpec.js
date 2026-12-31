import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { KeyspacesKeyspace } from "./KeyspacesKeyspace.js";
import { KeyspacesTable } from "./KeyspacesTable.js";

//  https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SQS.html
const GROUP = "Keyspaces";
const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    //
    KeyspacesKeyspace({}),
    KeyspacesTable({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

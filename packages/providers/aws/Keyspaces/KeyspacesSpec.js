import assert from "node:assert";
import rubico from "rubico";
const { pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { KeyspacesKeyspace } from "./KeyspacesKeyspace.js";
import { KeyspacesTable } from "./KeyspacesTable.js";

//  https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SQS.html
const GROUP = "Keyspaces";
const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    //
    KeyspacesKeyspace({}),
    KeyspacesTable({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);

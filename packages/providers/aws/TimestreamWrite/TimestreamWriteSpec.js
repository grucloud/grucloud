import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/TimestreamWrite.html

import { TimestreamWriteDatabase } from "./TimestreamWriteDatabase.js";
import { TimestreamWriteTable } from "./TimestreamWriteTable.js";

const GROUP = "TimestreamWrite";

const compare = compareAws({});

export default pipe([
  () => [
    //
    TimestreamWriteDatabase({ compare }),
    TimestreamWriteTable({ compare }),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  ),
]);

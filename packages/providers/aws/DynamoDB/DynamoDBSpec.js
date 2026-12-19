import assert from "node:assert";
import rubico from "rubico";
const { map, pipe } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { isOurMinion, compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { DynamoDBTable } from "./DynamoDBTable.js";
import { DynamoDBTableItem } from "./DynamoDBTableItem.js";
import { DynamoDBKinesisStreamingDestination } from "./DynamoDBKinesisStreamingDestination.js";

const GROUP = "DynamoDB";

const compare = compareAws({});

export default pipe([
  () => [
    //
    DynamoDBTable({}),
    DynamoDBTableItem({}),
    DynamoDBKinesisStreamingDestination({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({ group: GROUP, isOurMinion, compare: compare({}) }),
    ])
  ),
]);

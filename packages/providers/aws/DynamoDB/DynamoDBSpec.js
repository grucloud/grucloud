import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";
import { isOurMinion, compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { DynamoDBTable } from "./DynamoDBTable.js";
import { DynamoDBTableItem } from "./DynamoDBTableItem.js";
import { DynamoDBKinesisStreamingDestination } from "./DynamoDBKinesisStreamingDestination.js";

const GROUP = "DynamoDB";

const compare = compareAws({});

export default pipe(
  () => [
    //
    DynamoDBTable({}),
    DynamoDBTableItem({}),
    DynamoDBKinesisStreamingDestination({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, isOurMinion, compare: compare({}) })
    )
  )
);

import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { isOurMinion, compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { KinesisStream } from "./KinesisStream.js";
import { KinesisStreamConsumer } from "./KinesisStreamConsumer.js";

const GROUP = "Kinesis";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([KinesisStream, KinesisStreamConsumer]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        isOurMinion,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

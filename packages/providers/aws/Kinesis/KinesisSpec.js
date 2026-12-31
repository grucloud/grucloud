import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { isOurMinion, compareAws } from "../AwsCommon.js";
import { KinesisStream } from "./KinesisStream.js";
import { KinesisStreamConsumer } from "./KinesisStreamConsumer.js";

const GROUP = "Kinesis";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    KinesisStream({ compare }),
    KinesisStreamConsumer({ compare }),
  ],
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

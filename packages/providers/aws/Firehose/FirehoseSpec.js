import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { isOurMinion, compareAws } from "../AwsCommon.js";
import { FirehoseDeliveryStream } from "./FirehoseDeliveryStream.js";

const GROUP = "Firehose";

const tagsKey = "Tags";

const compareFirehose = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    FirehoseDeliveryStream({ compare: compareFirehose }),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        isOurMinion,
        tagsKey,
        compare: compareFirehose({}),
      })
    )
  )
);

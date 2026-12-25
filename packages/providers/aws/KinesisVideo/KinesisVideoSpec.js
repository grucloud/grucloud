import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { KinesisVideoStream } from "./KinesisVideoStream.js";

const GROUP = "KinesisVideo";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    KinesisVideoStream({ compare }),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

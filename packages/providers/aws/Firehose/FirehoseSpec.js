import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { isOurMinion, compareAws } from "../AwsCommon.js";
import { FirehoseDeliveryStream } from "./FirehoseDeliveryStream.js";

const GROUP = "Firehose";

const tagsKey = "Tags";

const compareFirehose = compareAws({ tagsKey });

export default pipe([
  () => [
    //
    FirehoseDeliveryStream({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        isOurMinion,
        tagsKey,
        compare: compareFirehose({}),
      }),
    ])
  ),
]);

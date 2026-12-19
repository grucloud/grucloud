import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { KinesisAnalyticsV2Application } from "./KinesisAnalyticsV2Application.js";

// const {
//   KinesisAnalyticsV2ApplicationSnapshot,
// } = require("./KinesisAnalyticsV2ApplicationSnapshot");

const GROUP = "KinesisAnalyticsV2";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    //
    KinesisAnalyticsV2Application({ compare }),
    // KinesisAnalyticsV2ApplicationSnapshot({ compare }),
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

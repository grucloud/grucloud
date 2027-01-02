import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { KinesisAnalyticsV2Application } from "./KinesisAnalyticsV2Application.js";

// const {
//   KinesisAnalyticsV2ApplicationSnapshot,
// } = require("./KinesisAnalyticsV2ApplicationSnapshot");

const GROUP = "KinesisAnalyticsV2";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    KinesisAnalyticsV2Application({ compare }),
    // KinesisAnalyticsV2ApplicationSnapshot({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

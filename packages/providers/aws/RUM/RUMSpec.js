import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

const GROUP = "RUM";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { RUMAppMonitor } from "./RUMAppMonitor.js";
import { RUMMetricsDestination } from "./RUMMetricsDestination.js";

export default pipe(
  () => [
    //
    RUMAppMonitor({ compare }),
    RUMMetricsDestination({ compare }),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);

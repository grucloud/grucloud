import assert from "node:assert";
import { defaultsDeep, get, map, omit, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { InternetMonitorMonitor } from "./InternetMonitorMonitor.js";

const GROUP = "InternetMonitor";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    InternetMonitorMonitor({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

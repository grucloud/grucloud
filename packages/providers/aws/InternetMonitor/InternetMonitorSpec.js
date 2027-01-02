import assert from "node:assert";
import { all, defaultsDeep, get, map, omit, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { InternetMonitorMonitor } from "./InternetMonitorMonitor.js";

const GROUP = "InternetMonitor";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    InternetMonitorMonitor,
  ]),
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

import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "MediaConnect";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

import { MediaConnectFlow } from "./MediaConnectFlow.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    MediaConnectFlow,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);

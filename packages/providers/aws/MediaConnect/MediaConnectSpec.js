import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "MediaConnect";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MediaConnectFlow } from "./MediaConnectFlow.js";

export default pipe(
  () => [
    //
    MediaConnectFlow({}),
  ],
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

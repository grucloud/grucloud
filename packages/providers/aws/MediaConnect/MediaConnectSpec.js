import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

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
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);

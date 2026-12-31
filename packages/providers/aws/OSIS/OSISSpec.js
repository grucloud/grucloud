import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OSIS.html

import { OSISPipeline } from "./OSISPipeline.js";

const GROUP = "OSIS";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    //
    OSISPipeline({}),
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

import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { PipesPipe } from "./PipesPipe.js";

const GROUP = "Pipes";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Pipes.html
export default pipe(
  () => [
    //
    PipesPipe({}),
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

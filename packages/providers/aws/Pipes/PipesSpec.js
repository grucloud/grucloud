import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { PipesPipe } from "./PipesPipe.js";

const GROUP = "Pipes";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Pipes.html
export default pipe([
  () => [
    //
    PipesPipe({}),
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

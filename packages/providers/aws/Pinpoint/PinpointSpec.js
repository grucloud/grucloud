import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Pinpoint.html

import { PinpointApp } from "./PinpointApp.js";
import { PinpointEmailChannel } from "./PinpointEmailChannel.js";
import { PinpointEventStream } from "./PinpointEventStream.js";

const GROUP = "Pinpoint";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    //
    PinpointApp({}),
    PinpointEmailChannel({}),
    PinpointEventStream({}),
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

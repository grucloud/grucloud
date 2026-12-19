import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EventBridge.html
import { EventBridgeEndpoint } from "./EventBridgeEndpoint.js";

const GROUP = "EventBridge";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe([
  () => [EventBridgeEndpoint({})],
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

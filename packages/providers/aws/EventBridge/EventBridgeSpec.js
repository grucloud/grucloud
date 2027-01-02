import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EventBridge.html
import { EventBridgeEndpoint } from "./EventBridgeEndpoint.js";

const GROUP = "EventBridge";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [EventBridgeEndpoint({})],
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

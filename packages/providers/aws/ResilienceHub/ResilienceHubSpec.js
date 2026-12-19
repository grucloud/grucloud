import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ResilienceHub.html

import { ResilienceHubApp } from "./ResilienceHubApp.js";
import { ResilienceHubResiliencyPolicy } from "./ResilienceHubResiliencyPolicy.js";

const GROUP = "ResilienceHub";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    //
    ResilienceHubApp({}),
    ResilienceHubResiliencyPolicy({}),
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

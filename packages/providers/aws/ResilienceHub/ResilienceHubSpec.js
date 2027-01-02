import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ResilienceHub.html

import { ResilienceHubApp } from "./ResilienceHubApp.js";
import { ResilienceHubResiliencyPolicy } from "./ResilienceHubResiliencyPolicy.js";

const GROUP = "ResilienceHub";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    ResilienceHubApp,
    ResilienceHubResiliencyPolicy,
  ]),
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

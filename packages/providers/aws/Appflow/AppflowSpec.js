import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Appflow.html

import { AppflowFlow } from "./AppflowFlow.js";
import { AppflowConnectorProfile } from "./AppflowConnectorProfile.js";

const GROUP = "Appflow";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    AppflowFlow,
    AppflowConnectorProfile,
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

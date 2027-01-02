import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { CodePipelineCustomActionType } from "./CodePipelineCustomActionType.js";
import { CodePipelinePipeline } from "./CodePipelinePipeline.js";
import { CodePipelineWebhook } from "./CodePipelineWebhook.js";

const GROUP = "CodePipeline";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    CodePipelineCustomActionType,
    CodePipelinePipeline,
    CodePipelineWebhook,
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

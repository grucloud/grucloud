import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { CodePipelineCustomActionType } from "./CodePipelineCustomActionType.js";
import { CodePipelinePipeline } from "./CodePipelinePipeline.js";
import { CodePipelineWebhook } from "./CodePipelineWebhook.js";

const GROUP = "CodePipeline";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    //
    CodePipelineCustomActionType({}),
    CodePipelinePipeline({}),
    CodePipelineWebhook({}),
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

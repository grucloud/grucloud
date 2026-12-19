import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { CodePipelineCustomActionType } from "./CodePipelineCustomActionType.js";
import { CodePipelinePipeline } from "./CodePipelinePipeline.js";
import { CodePipelineWebhook } from "./CodePipelineWebhook.js";

const GROUP = "CodePipeline";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    //
    CodePipelineCustomActionType({}),
    CodePipelinePipeline({}),
    CodePipelineWebhook({}),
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

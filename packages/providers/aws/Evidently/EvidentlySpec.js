import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Evidently.html
import { EvidentlyExperiment } from "./EvidentlyExperiment.js";
import { EvidentlyFeature } from "./EvidentlyFeature.js";
import { EvidentlyLaunch } from "./EvidentlyLaunch.js";
import { EvidentlyProject } from "./EvidentlyProject.js";
import { EvidentlySegment } from "./EvidentlySegment.js";

const GROUP = "Evidently";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    EvidentlyExperiment({}),
    EvidentlyFeature({}),
    EvidentlyLaunch({}),
    EvidentlyProject({}),
    EvidentlySegment({}),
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

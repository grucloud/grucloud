import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { RekognitionCollection } from "./RekognitionCollection.js";
import { RekognitionProject } from "./RekognitionProject.js";
import { RekognitionStreamProcessor } from "./RekognitionStreamProcessor.js";

const GROUP = "Rekognition";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    RekognitionCollection({ compare }),
    RekognitionProject({ compare }),
    RekognitionStreamProcessor({ compare }),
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

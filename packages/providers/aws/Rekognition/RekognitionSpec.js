import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { RekognitionCollection } from "./RekognitionCollection.js";
import { RekognitionProject } from "./RekognitionProject.js";
import { RekognitionStreamProcessor } from "./RekognitionStreamProcessor.js";

const GROUP = "Rekognition";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    RekognitionCollection({ compare }),
    RekognitionProject({ compare }),
    RekognitionStreamProcessor({ compare }),
  ],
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

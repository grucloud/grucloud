import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { EMRBlockPublicAccessConfiguration } from "./EMRBlockPublicAccessConfiguration.js";
import { EMRCluster } from "./EMRCluster.js";
import { EMRStudio } from "./EMRStudio.js";
import { EMRStudioSessionMapping } from "./EMRStudioSessionMapping.js";

const GROUP = "EMR";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    //
    EMRBlockPublicAccessConfiguration({}),
    EMRCluster({}),
    EMRStudio({}),
    EMRStudioSessionMapping({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

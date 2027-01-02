import assert from "node:assert";
import path from "node:path";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { EMRBlockPublicAccessConfiguration } from "./EMRBlockPublicAccessConfiguration.js";
import { EMRCluster } from "./EMRCluster.js";
import { EMRStudio } from "./EMRStudio.js";
import { EMRStudioSessionMapping } from "./EMRStudioSessionMapping.js";

const GROUP = "EMR";

// The instances of a cluster, and their volumes, are the ones of EC2.
const cost = createCost(
  import.meta.dirname,
  path.join(import.meta.dirname, "../EC2")
);

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => ({ cost }),
  all([
    EMRBlockPublicAccessConfiguration,
    EMRCluster,
    EMRStudio,
    EMRStudioSessionMapping,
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

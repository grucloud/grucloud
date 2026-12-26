import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { DocDBElasticCluster } from "./DocDBElasticCluster.js";

const GROUP = "DocDBElastic";

const tagsKey = "tags";
const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    DocDBElasticCluster({ compare }),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}), tagsKey })
    )
  )
);

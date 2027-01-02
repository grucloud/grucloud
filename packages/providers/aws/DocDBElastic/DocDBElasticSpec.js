import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { createCost } from "../AwsCost.js";
import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { DocDBElasticCluster } from "./DocDBElasticCluster.js";

const GROUP = "DocDBElastic";

const tagsKey = "tags";
const compare = compareAws({ tagsKey });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([DocDBElasticCluster]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}), tagsKey })
    )
  )
);

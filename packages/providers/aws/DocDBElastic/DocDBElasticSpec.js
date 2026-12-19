import assert from "node:assert";
import rubico from "rubico";
const { map, pipe } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { DocDBElasticCluster } from "./DocDBElasticCluster.js";

const GROUP = "DocDBElastic";

const tagsKey = "tags";
const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    //
    DocDBElasticCluster({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}), tagsKey }),
    ])
  ),
]);

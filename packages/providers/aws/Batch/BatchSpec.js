import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost();

import { BatchComputeEnvironment } from "./BatchComputeEnvironment.js";
import { BatchJobDefinition } from "./BatchJobDefinition.js";
import { BatchJobQueue } from "./BatchJobQueue.js";
import { BatchSchedulingPolicy } from "./BatchSchedulingPolicy.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    BatchComputeEnvironment,
    BatchJobDefinition,
    BatchJobQueue,
    BatchSchedulingPolicy,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: "Batch",
        compare: compare({}),
        tagsKey,
      })
    )
  )
);

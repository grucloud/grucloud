import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { BatchComputeEnvironment } from "./BatchComputeEnvironment.js";
import { BatchJobDefinition } from "./BatchJobDefinition.js";
import { BatchJobQueue } from "./BatchJobQueue.js";
import { BatchSchedulingPolicy } from "./BatchSchedulingPolicy.js";

export default pipe(
  () => [
    BatchComputeEnvironment({}),
    BatchJobDefinition({}),
    BatchJobQueue({}),
    BatchSchedulingPolicy({}),
  ],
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

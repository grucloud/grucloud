import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { BatchComputeEnvironment } from "./BatchComputeEnvironment.js";
import { BatchJobDefinition } from "./BatchJobDefinition.js";
import { BatchJobQueue } from "./BatchJobQueue.js";
import { BatchSchedulingPolicy } from "./BatchSchedulingPolicy.js";

export default pipe([
  () => [
    BatchComputeEnvironment({}),
    BatchJobDefinition({}),
    BatchJobQueue({}),
    BatchSchedulingPolicy({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: "Batch",
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);

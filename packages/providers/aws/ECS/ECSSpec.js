import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { ECSCluster } from "./ECSCluster.js";
import { ECSCapacityProvider } from "./ECSCapacityProvider.js";
import { ECSService } from "./ECSService.js";
import { ECSTaskSet } from "./ECSTaskSet.js";
import { ECSTaskDefinition } from "./ECSTaskDefinition.js";
import { ECSTask } from "./ECSTask.js";

//const { ECSContainerInstance } = require("./ECSContainerInstance");

const GROUP = "ECS";
const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    ECSCapacityProvider,
    ECSCluster,
    ECSService,
    ECSTask,
    ECSTaskSet,
    ECSTaskDefinition,
    // {
    //   type: "ContainerInstance",
    //   dependencies: {
    //     cluster: {
    //       type: "Cluster",
    //       group: "ECS",
    //       parent: true,
    //       dependencyId: ({ lives, config }) => get("clusterArn"),
    //     },
    //   },
    //   Client: ECSContainerInstance,
    // },
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, tagsKey, compare: compare({}) })
    )
  )
);

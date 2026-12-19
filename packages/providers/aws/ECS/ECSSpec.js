import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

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

export default pipe([
  () => [
    ECSCapacityProvider({ compare }),
    ECSCluster({ compare }),
    ECSService({ compare }),
    ECSTask({ compare }),
    ECSTaskSet({ compare }),
    ECSTaskDefinition({ compare }),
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
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({ group: GROUP, tagsKey, compare: compare({}) }),
    ])
  ),
]);

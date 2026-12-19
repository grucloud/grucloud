import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { isOurMinionFactory, compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { RDSDBCluster } from "./RDSDBCluster.js";
import { RDSDBClusterEndpoint } from "./RDSDBClusterEndpoint.js";
import { RDSDBClusterParameterGroup } from "./RDSDBClusterParameterGroup.js";
import { RDSDBClusterSnapshot } from "./RDSDBClusterSnapshot.js";
import { RDSDBEngineVersion } from "./RDSDBEngineVersion.js";
import { RDSDBInstance } from "./RDSDBInstance.js";
import { RDSDBSubnetGroup } from "./RDSDBSubnetGroup.js";
import { RDSDBProxy } from "./RDSDBProxy.js";
import { RDSDBProxyTargetGroup } from "./RDSDBProxyTargetGroup.js";
import { RDSDBSnapshot } from "./RDSDBSnapshot.js";
import { RDSEventSubscription } from "./RDSEventSubscription.js";
import { RDSExportTask } from "./RDSExportTask.js";
import { RDSGlobalCluster } from "./RDSGlobalCluster.js";
import { RDSOptionGroup } from "./RDSOptionGroup.js";

const GROUP = "RDS";
const compareRDS = compareAws({});

export default pipe([
  () => [
    RDSDBCluster({ compare: compareRDS }),
    RDSDBClusterEndpoint({ compare: compareRDS }),
    RDSDBClusterParameterGroup({ compare: compareRDS }),
    RDSDBClusterSnapshot({}),
    RDSDBEngineVersion({ compare: compareRDS }),
    RDSDBInstance({ compare: compareRDS }),
    RDSDBProxy({}),
    RDSDBProxyTargetGroup({}),
    RDSDBSnapshot({}),
    RDSDBSubnetGroup({ compare: compareRDS }),
    RDSEventSubscription({ compare: compareRDS }),
    RDSExportTask({}),
    RDSGlobalCluster({}),
    RDSOptionGroup({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compareRDS({}),
        isOurMinion: isOurMinionFactory({ tags: "TagList" }),
      }),
    ])
  ),
]);

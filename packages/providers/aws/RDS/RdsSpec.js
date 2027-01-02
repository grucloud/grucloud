import assert from "node:assert";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";
import { createCost } from "../AwsCost.js";
import { isOurMinionFactory, compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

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

const cost = createCost(import.meta.dirname);
const compareRDS = compareAws({});

export default pipe(
  () => ({ compare: compareRDS, cost }),
  all([
    RDSDBCluster,
    RDSDBClusterEndpoint,
    RDSDBClusterParameterGroup,
    RDSDBClusterSnapshot,
    RDSDBEngineVersion,
    RDSDBInstance,
    RDSDBProxy,
    RDSDBProxyTargetGroup,
    RDSDBSnapshot,
    RDSDBSubnetGroup,
    RDSEventSubscription,
    RDSExportTask,
    RDSGlobalCluster,
    RDSOptionGroup,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compareRDS({}),
        isOurMinion: isOurMinionFactory({ tags: "TagList" }),
      })
    )
  )
);

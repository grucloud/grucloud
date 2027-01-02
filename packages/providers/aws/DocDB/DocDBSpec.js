import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { createCost } from "../AwsCost.js";
import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { DocDBDBCluster } from "./DocDBDBCluster.js";
import { DocDBDBClusterParameterGroup } from "./DocDBDBClusterParameterGroup.js";
import { DocDBDBClusterSnapshot } from "./DocDBDBClusterSnapshot.js";
import { DocDBDBInstance } from "./DocDBDBInstance.js";
import { DocDBDBSubnetGroup } from "./DocDBDBSubnetGroup.js";
import { DocDBEventSubscription } from "./DocDBEventSubscription.js";
import { DocDBGlobalCluster } from "./DocDBGlobalCluster.js";

const GROUP = "DocDB";

const cost = createCost(import.meta.dirname);

const compare = compareAws({});

export default pipe(
  () => ({ compare, cost }),
  all([
    DocDBDBCluster,
    DocDBDBClusterParameterGroup,
    DocDBDBClusterSnapshot,
    DocDBDBInstance,
    DocDBDBSubnetGroup,
    DocDBEventSubscription,
    DocDBGlobalCluster,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}) })
    )
  )
);

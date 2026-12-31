import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";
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

const compare = compareAws({});

export default pipe(
  () => [
    //
    DocDBDBCluster({ compare }),
    DocDBDBClusterParameterGroup({}),
    DocDBDBClusterSnapshot({}),
    DocDBDBInstance({}),
    DocDBDBSubnetGroup({}),
    DocDBEventSubscription({}),
    DocDBGlobalCluster({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}) })
    )
  )
);

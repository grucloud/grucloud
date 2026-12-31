import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Redshift";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
import { RedshiftCluster } from "./RedshiftCluster.js";

import { RedshiftClusterParameterGroup } from "./RedshiftClusterParameterGroup.js";

import { RedshiftClusterSubnetGroup } from "./RedshiftClusterSubnetGroup.js";

import { RedshiftEndpointAccess } from "./RedshiftEndpointAccess.js";
import { RedshiftEndpointAuthorization } from "./RedshiftEndpointAuthorization.js";
import { RedshiftEventSubscription } from "./RedshiftEventSubscription.js";
import { RedshiftPartner } from "./RedshiftPartner.js";
import { RedshiftScheduledAction } from "./RedshiftScheduledAction.js";
import { RedshiftUsageLimit } from "./RedshiftUsageLimit.js";

//
export default pipe(
  () => [
    RedshiftCluster({ compare }),
    RedshiftClusterParameterGroup({ compare }),
    RedshiftClusterSubnetGroup({ compare }),
    RedshiftEndpointAccess({}),
    RedshiftEndpointAuthorization({}),
    RedshiftEventSubscription({ compare }),
    RedshiftPartner({}),
    RedshiftScheduledAction({}),
    RedshiftUsageLimit({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);

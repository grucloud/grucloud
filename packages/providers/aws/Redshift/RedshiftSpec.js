import assert from "node:assert";
import path from "node:path";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

const GROUP = "Redshift";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
// The VPC endpoints have the prices of EC2.
const cost = createCost(
  import.meta.dirname,
  path.join(import.meta.dirname, "../EC2")
);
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
  () => ({ compare, cost }),
  all([
    RedshiftCluster,
    RedshiftClusterParameterGroup,
    RedshiftClusterSubnetGroup,
    RedshiftEndpointAccess,
    RedshiftEndpointAuthorization,
    RedshiftEventSubscription,
    RedshiftPartner,
    RedshiftScheduledAction,
    RedshiftUsageLimit,
  ]),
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

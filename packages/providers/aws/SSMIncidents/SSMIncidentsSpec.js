import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

const GROUP = "SSMIncidents";
const tagsKey = "tags";
const compare = compareAws({ tagsKey });
const cost = createCost(import.meta.dirname);

import { SSMIncidentsReplicationSet } from "./SSMIncidentsReplicationSet.js";
import { SSMIncidentsResponsePlan } from "./SSMIncidentsResponsePlan.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    SSMIncidentsReplicationSet,
    SSMIncidentsResponsePlan,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);

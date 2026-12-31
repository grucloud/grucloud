import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "SSMIncidents";
const tagsKey = "tags";
const compare = compareAws({ tagsKey });

import { SSMIncidentsReplicationSet } from "./SSMIncidentsReplicationSet.js";
import { SSMIncidentsResponsePlan } from "./SSMIncidentsResponsePlan.js";

export default pipe(
  () => [
    //
    SSMIncidentsReplicationSet({}),
    SSMIncidentsResponsePlan({}),
  ],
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

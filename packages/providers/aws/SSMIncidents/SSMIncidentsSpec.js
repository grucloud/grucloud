import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "SSMIncidents";
const tagsKey = "tags";
const compare = compareAws({ tagsKey });

import { SSMIncidentsReplicationSet } from "./SSMIncidentsReplicationSet.js";
import { SSMIncidentsResponsePlan } from "./SSMIncidentsResponsePlan.js";

export default pipe([
  () => [
    //
    SSMIncidentsReplicationSet({}),
    SSMIncidentsResponsePlan({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);

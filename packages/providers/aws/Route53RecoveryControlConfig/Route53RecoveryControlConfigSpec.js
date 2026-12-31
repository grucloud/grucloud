import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { Route53RecoveryControlConfigCluster } from "./Route53RecoveryControlConfigCluster.js";

import { Route53RecoveryControlConfigControlPanel } from "./Route53RecoveryControlConfigControlPanel.js";

import { Route53RecoveryControlConfigRoutingControl } from "./Route53RecoveryControlConfigRoutingControl.js";

import { Route53RecoveryControlConfigSafetyRule } from "./Route53RecoveryControlConfigSafetyRule.js";

const compare = compareAws({});

export default pipe(
  () => [
    Route53RecoveryControlConfigCluster({}),
    Route53RecoveryControlConfigControlPanel({}),
    Route53RecoveryControlConfigRoutingControl({}),
    Route53RecoveryControlConfigSafetyRule({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: "Route53RecoveryControlConfig",
        compare: compare({}),
      })
    )
  )
);

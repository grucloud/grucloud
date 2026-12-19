import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { Route53RecoveryControlConfigCluster } from "./Route53RecoveryControlConfigCluster.js";

import { Route53RecoveryControlConfigControlPanel } from "./Route53RecoveryControlConfigControlPanel.js";

import { Route53RecoveryControlConfigRoutingControl } from "./Route53RecoveryControlConfigRoutingControl.js";

import { Route53RecoveryControlConfigSafetyRule } from "./Route53RecoveryControlConfigSafetyRule.js";

const compare = compareAws({});

export default pipe([
  () => [
    Route53RecoveryControlConfigCluster({}),
    Route53RecoveryControlConfigControlPanel({}),
    Route53RecoveryControlConfigRoutingControl({}),
    Route53RecoveryControlConfigSafetyRule({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: "Route53RecoveryControlConfig",
        compare: compare({}),
      }),
    ])
  ),
]);

import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { Route53RecoveryReadinessCell } from "./Route53RecoveryReadinessCell.js";
import { Route53RecoveryReadinessRecoveryGroup } from "./Route53RecoveryReadinessRecoveryGroup.js";

import { Route53RecoveryReadinessReadinessCheck } from "./Route53RecoveryReadinessReadinessCheck.js";

import { Route53RecoveryReadinessResourceSet } from "./Route53RecoveryReadinessResourceSet.js";

const GROUP = "Route53RecoveryReadiness";

const compare = compareAws({});

export default pipe([
  () => [
    Route53RecoveryReadinessCell({}),
    Route53RecoveryReadinessReadinessCheck({}),
    Route53RecoveryReadinessRecoveryGroup({}),
    Route53RecoveryReadinessResourceSet({}),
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

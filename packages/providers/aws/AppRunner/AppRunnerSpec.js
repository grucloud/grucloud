import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { AppRunnerAutoScalingConfiguration } from "./AppRunnerAutoScalingConfiguration.js";

import { AppRunnerConnection } from "./AppRunnerConnection.js";
import { AppRunnerCustomDomain } from "./AppRunnerCustomDomain.js";

import { AppRunnerObservabilityConfiguration } from "./AppRunnerObservabilityConfiguration.js";
import { AppRunnerService } from "./AppRunnerService.js";
import { AppRunnerVpcConnector } from "./AppRunnerVpcConnector.js";
import { AppRunnerVpcIngressConnection } from "./AppRunnerVpcIngressConnection.js";

const GROUP = "AppRunner";

const compare = compareAws({});
const cost = createCost(import.meta.dirname);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppRunner.html

export default pipe(
  () => ({ cost }),
  all([
    AppRunnerAutoScalingConfiguration,
    AppRunnerCustomDomain,
    AppRunnerConnection,
    AppRunnerObservabilityConfiguration,
    AppRunnerService,
    AppRunnerVpcConnector,
    AppRunnerVpcIngressConnection,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare() })
    )
  )
);

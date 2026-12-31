import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";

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

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppRunner.html

export default pipe(
  () => [
    AppRunnerAutoScalingConfiguration({}),
    AppRunnerCustomDomain({}),
    AppRunnerConnection({}),
    AppRunnerObservabilityConfiguration({}),
    AppRunnerService({}),
    AppRunnerVpcConnector({}),
    AppRunnerVpcIngressConnection({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare() })
    )
  )
);

import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { AppConfigApplication } from "./AppConfigApplication.js";
import { AppConfigDeployment } from "./AppConfigDeployment.js";
import { AppConfigDeploymentStrategy } from "./AppConfigDeploymentStrategy.js";
import { AppConfigConfigurationProfile } from "./AppConfigConfigurationProfile.js";
import { AppConfigEnvironment } from "./AppConfigEnvironment.js";
import { AppConfigExtension } from "./AppConfigExtension.js";
import { AppConfigExtensionAssociation } from "./AppConfigExtensionAssociation.js";

import { AppConfigHostedConfigurationVersion } from "./AppConfigHostedConfigurationVersion.js";

const compareAppConfig = compareAws({});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html

export default pipe(
  () => [
    AppConfigApplication(),
    AppConfigConfigurationProfile(),
    AppConfigDeployment(),
    AppConfigDeploymentStrategy(),
    AppConfigEnvironment(),
    AppConfigExtension({}),
    AppConfigExtensionAssociation({}),
    AppConfigHostedConfigurationVersion({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: "AppConfig",
        compare: compareAppConfig(),
        cost: free,
      })
    )
  )
);

import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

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

export default pipe([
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
    pipe([
      createAwsService,
      defaultsDeep({
        group: "AppConfig",
        compare: compareAppConfig(),
      }),
    ])
  ),
]);

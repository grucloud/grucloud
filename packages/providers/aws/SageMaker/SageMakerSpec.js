import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html

import { SageMakerApp } from "./SageMakerApp.js";
import { SageMakerAppImageConfig } from "./SageMakerAppImageConfig.js";
import { SageMakerCodeRepository } from "./SageMakerCodeRepository.js";
import { SageMakerDevice } from "./SageMakerDevice.js";
import { SageMakerDeviceFleet } from "./SageMakerDeviceFleet.js";
import { SageMakerDataQualityJobDefinition } from "./SageMakerDataQualityJobDefinition.js";
import { SageMakerDomain } from "./SageMakerDomain.js";
import { SageMakerEndpoint } from "./SageMakerEndpoint.js";
import { SageMakerEndpointConfig } from "./SageMakerEndpointConfig.js";
import { SageMakerFeatureGroup } from "./SageMakerFeatureGroup.js";
import { SageMakerFlowDefinition } from "./SageMakerFlowDefinition.js";
import { SageMakerHumanTaskUi } from "./SageMakerHumanTaskUi.js";
import { SageMakerImage } from "./SageMakerImage.js";
import { SageMakerImageVersion } from "./SageMakerImageVersion.js";
import { SageMakerModel } from "./SageMakerModel.js";
import { SageMakerModelPackageGroup } from "./SageMakerModelPackageGroup.js";
import { SageMakerModelPackageGroupPolicy } from "./SageMakerModelPackageGroupPolicy.js";
import { SageMakerMonitoringSchedule } from "./SageMakerMonitoringSchedule.js";
import { SageMakerNotebookInstance } from "./SageMakerNotebookInstance.js";
import { SageMakerNotebookInstanceLifecycleConfig } from "./SageMakerNotebookInstanceLifecycleConfig.js";
import { SageMakerProject } from "./SageMakerProject.js";
import { SageMakerServiceCatalogPortfolio } from "./SageMakerServiceCatalogPortfolio.js";

import { SageMakerSpace } from "./SageMakerSpace.js";
import { SageMakerStudioLifecycleConfig } from "./SageMakerStudioLifecycleConfig.js";
import { SageMakerUserProfile } from "./SageMakerUserProfile.js";
import { SageMakerWorkforce } from "./SageMakerWorkforce.js";
import { SageMakerWorkteam } from "./SageMakerWorkteam.js";

const GROUP = "SageMaker";

const compare = compareAws({});

export default pipe([
  () => [
    SageMakerApp({}),
    SageMakerAppImageConfig({}),
    SageMakerCodeRepository({}),
    SageMakerDevice({}),
    SageMakerDeviceFleet({}),
    SageMakerDataQualityJobDefinition({}),
    SageMakerDomain({}),
    SageMakerEndpoint({}),
    SageMakerEndpointConfig({}),
    SageMakerFeatureGroup({}),
    SageMakerFlowDefinition({}),
    SageMakerHumanTaskUi({}),
    SageMakerImage({}),
    SageMakerImageVersion({}),
    SageMakerModel({}),
    SageMakerModelPackageGroup({}),
    SageMakerModelPackageGroupPolicy({}),
    SageMakerMonitoringSchedule({}),
    SageMakerNotebookInstance({}),
    SageMakerNotebookInstanceLifecycleConfig({}),
    SageMakerProject({}),
    SageMakerServiceCatalogPortfolio({}),
    SageMakerSpace({}),
    SageMakerStudioLifecycleConfig({}),
    SageMakerUserProfile({}),
    SageMakerWorkforce({}),
    SageMakerWorkteam({}),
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

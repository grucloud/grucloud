import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ImageBuilder.html
import { ImagebuilderComponent } from "./ImagebuilderComponent.js";
import { ImagebuilderContainerRecipe } from "./ImagebuilderContainerRecipe.js";

import { ImagebuilderDistributionConfiguration } from "./ImagebuilderDistributionConfiguration.js";

import { ImagebuilderImageRecipe } from "./ImagebuilderImageRecipe.js";
import { ImagebuilderImage } from "./ImagebuilderImage.js";

import { ImagebuilderImagePipeline } from "./ImagebuilderImagePipeline.js";

import { ImagebuilderInfrastructureConfiguration } from "./ImagebuilderInfrastructureConfiguration.js";

const GROUP = "Imagebuilder";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    ImagebuilderComponent({}),
    ImagebuilderContainerRecipe({}),
    ImagebuilderDistributionConfiguration({}),
    ImagebuilderImage({}),
    ImagebuilderImagePipeline({}),
    ImagebuilderImageRecipe({}),
    ImagebuilderInfrastructureConfiguration({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);

import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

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
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    ImagebuilderComponent,
    ImagebuilderContainerRecipe,
    ImagebuilderDistributionConfiguration,
    ImagebuilderImage,
    ImagebuilderImagePipeline,
    ImagebuilderImageRecipe,
    ImagebuilderInfrastructureConfiguration,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

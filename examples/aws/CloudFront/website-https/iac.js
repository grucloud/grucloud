import config from "./config.js";
import { assign } from "riocuru";
import { AwsProvider } from "@grucloud/provider-aws";
import { createResources } from "./resources.js";
import { createResourcesS3Object } from "./resourcesS3Objects.js";

export const createStack = assign({
  provider: ({ createProvider }) =>
    createProvider(AwsProvider, {
      createResources: [createResourcesS3Object, createResources],
      config,
    }),
});

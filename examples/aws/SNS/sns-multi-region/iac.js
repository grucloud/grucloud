import { createResources } from "./resources.js";
import { AwsProvider } from "@grucloud/provider-aws";
import { map, pipe } from "riocuru";

const regions = ["us-east-1", "us-west-1", "eu-west-2"];

export const createStack = pipe(
  () => regions,
  map((region) => ({
    name: `aws-${region}`,
    providerFactory: AwsProvider,
    createResources,
    config: () => ({ projectName: "sns-multi", region }),
  })),
  (stacks) => ({
    stacks,
  })
);

import { AwsProvider } from "@grucloud/provider-aws";
import { map, pipe } from "riocuru";

const region = "us-east-1";
const includeGroups = ["ECR", "S3", "S3Control"];
const profiles = [
  //
  //"default",
  "e2e-alpha",
  "e2e-bravo",
  "e2e-charly",
  "e2e-delta",
  "e2e-echo",
  "e2e-foxtrot",
  "e2e-golf",
  "e2e-hotel",
  "e2e-india",
  "e2e-juliett",
  "e2e-kilo",
  "e2e-lima",
  "e2e-mike",
  "e2e-november",
  "e2e-oscar",
  "e2e-papa",
];

export const createStack = pipe(
  () => profiles,
  map((profile) => ({
    name: `${profile}`,
    providerFactory: AwsProvider,
    createResources: () => [],
    config: () => ({
      region,
      projectName: "empty-multi",
      credentials: { profile },
      //includeGroups,
    }),
  })),
  (stacks) => ({
    stacks,
  })
);

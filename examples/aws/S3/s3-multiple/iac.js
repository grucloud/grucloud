import config from "./config.js";

import { AwsProvider } from "@grucloud/provider-aws";

export const createResources = ({ riocuru: { map, pipe } }) =>
  pipe(
    2,
    (count) =>
      Array.from({ length: count }, (_, index) => `grucloud-bucket-${index}`),
    map((Name) => ({
      type: "Bucket",
      group: "S3",
      properties: ({ config }) => ({
        Name: `${Name}-${config.accountId()}`,
      }),
    }))
  );

export const createStack = async ({ createProvider }) => {
  const provider = await createProvider(AwsProvider, {
    createResources,
    config,
  });
  return { provider };
};

import config from "./config.js";

import { AwsProvider } from "@grucloud/provider-aws";

export const createResources = ({ provider, riocuru: { map, pipe } }) =>
  pipe(
    2,
    (count) =>
      Array.from({ length: count }, (_, index) => `grucloud-bucket-${index}`),
    map((Name) =>
      provider.S3.makeBucket({
        properties: () => ({ Name }),
      })
    )
  );

export const createStack = async ({ createProvider }) => {
  const provider = await createProvider(AwsProvider, {
    createResources,
    config,
  });
  return { provider };
};

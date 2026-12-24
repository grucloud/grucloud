import assert from "node:assert";
import {
  defaultsDeep,
  get,
  gte,
  map,
  pipe,
  size,
  tap,
  tryCatch,
  when,
} from "riocuru";

import { createEndpoint } from "../AwsCommon.js";
import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const inferRequestMACSec = pipe(
  when(
    gte(pipe(get("macSecKeys"), size), 1),
    defaultsDeep({ requestMACSec: true })
  )
);

const deleteSecret =
  ({ config }) =>
  ({ secretARN }) =>
    pipe(
      tap(() => {
        assert(config);
        assert(secretARN);
      }),
      () => config,
      createEndpoint({
        packageName: "secrets-manager",
        entryPoint: "SecretsManager",
      }),
      tap((endpoint) => {
        assert(endpoint);
      }),
      (endpoint) =>
        tryCatch(
          pipe(
            () => ({
              SecretId: secretARN,
              //ForceDeleteWithoutRecovery: true,
            }),
            endpoint().deleteSecret
          ),
          (error) =>
            pipe(
              tap((params) => {
                assert(error);
              })
            )()
        )()
    )();

export { deleteSecret };

export const deleteSecrets = ({ config }) =>
  tap(
    pipe(
      tap((params) => {
        assert(config);
      }),
      get("macSecKeys"),
      map(deleteSecret({ config }))
    )
  );

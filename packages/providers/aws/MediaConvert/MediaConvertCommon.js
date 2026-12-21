import assert from "node:assert";
import { assign, first, get, objOf, pipe, tap, tryCatch } from "riocuru";

import { createEndpoint } from "../AwsCommon.js";
import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "Arn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const setup = ({ config }) =>
  pipe(
    () => config,
    createEndpoint({ packageName: "mediaconvert", entryPoint: "MediaConvert" }),
    (endpoint) =>
      pipe(
        () => ({
          Mode: "DEFAULT",
        }),
        endpoint().describeEndpoints,
        get("Endpoints"),
        first,
        get("Url"),
        tap((url) => {
          assert(url);
        }),
        objOf("endpoint")
      )()
  )();
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConvert.html#listTagsForResource-property
export const assignTags = ({ buildArn, endpoint, endpointConfig }) =>
  pipe(
    tap((params) => {
      assert(endpointConfig);
    }),
    assign({
      Tags: tryCatch(
        pipe(
          buildArn,
          objOf("Arn"),
          endpoint(endpointConfig).listTagsForResource,
          get("ResourceTags.Tags")
        ),
        (error) =>
          pipe(
            tap((params) => {
              assert(error);
            }),
            () => []
          )()
      ),
    })
  );

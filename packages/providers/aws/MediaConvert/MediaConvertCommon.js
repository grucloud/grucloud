import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const { first } = rubicoX;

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
  pipe([
    () => config,
    createEndpoint("mediaconvert", "MediaConvert"),
    (endpoint) =>
      pipe([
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
        (endpoint) => ({ endpoint }),
      ])(),
  ])();
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConvert.html#listTagsForResource-property
export const assignTags = ({ buildArn, endpoint, endpointConfig }) =>
  pipe([
    tap((params) => {
      assert(endpointConfig);
    }),
    assign({
      Tags: tryCatch(
        pipe([
          buildArn,
          (Arn) => ({ Arn }),
          endpoint(endpointConfig).listTagsForResource,
          get("ResourceTags.Tags"),
        ]),
        (error) =>
          pipe([
            tap((params) => {
              assert(error);
            }),
            () => [],
          ])()
      ),
    }),
  ]);

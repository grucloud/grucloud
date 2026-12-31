import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { createTagger, createTagReader } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceId",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#tagResource-property
export const tagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe(
      tap((params) => {
        assert(live);
      }),
      (Tags) => ({ ResourceId: buildArn(live), Tags }),

      endpoint().tagResource
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#untagResource-property
export const untagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe(
      (TagKeys) => ({ ResourceId: buildArn(live), TagKeys }),
      endpoint().untagResource
    );

export const assignTags = createTagReader({ ResourceArn: "ResourceId" });

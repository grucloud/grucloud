import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";

import { createTagger, createTagReader } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#tagResource-property
export const tagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe(
      tap((params) => {
        assert(live);
      }),
      (Tags) => ({ ResourceArn: buildArn(live), Tags }),
      endpoint().tagResource
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecurityHub.html#untagResource-property
export const untagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe(
      (TagKeys) => ({ ResourceArn: buildArn(live), TagKeys }),
      endpoint().untagResource
    );

export const ignoreErrorCodes = [
  "ResourceNotFoundException",
  "InvalidAccessException",
];

export const assignTags = createTagReader();

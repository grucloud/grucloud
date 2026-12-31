import assert from "node:assert";
import { pipe, tap } from "riocuru";
import { createTagger, createTagReader } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "Resource",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#tagResource-property
export const tagResource =
  ({ lambda }) =>
  ({ id, live }) =>
    pipe(
      tap((params) => {
        assert(live);
      }),
      (Tags) => ({ Resource: id, Tags }),
      lambda().tagResource
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lambda.html#untagResource-property
export const untagResource =
  ({ lambda }) =>
  ({ id }) =>
    pipe((TagKeys) => ({ Resource: id, TagKeys }), lambda().untagResource);

export const assignTags = createTagReader({
  method: "listTags",
  ResourceArn: "Resource",
});

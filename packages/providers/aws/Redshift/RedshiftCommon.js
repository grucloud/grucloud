import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "createTags",
  methodUnTagResource: "deleteTags",
  ResourceArn: "ResourceName",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Redshift.html#createTags-property
export const tagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(live);
      }),
      (Tags) => ({ ResourceName: buildArn(live), Tags }),
      endpoint().createTags,
    ]);
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Redshift.html#deleteTags-property
export const untagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      (TagKeys) => ({ ResourceName: buildArn(live), TagKeys }),
      endpoint().deleteTags,
    ]);

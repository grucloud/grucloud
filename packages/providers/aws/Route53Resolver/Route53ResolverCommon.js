import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, assign } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#tagResource-property
export const tagResource =
  ({ endpoint }) =>
  ({ id, live }) =>
    pipe([
      tap((params) => {
        assert(live);
      }),
      (Tags) => ({ ResourceArn: id, Tags }),
      endpoint().tagResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#untagResource-property
export const untagResource =
  ({ endpoint }) =>
  ({ id, live }) =>
    pipe([
      (TagKeys) => ({ ResourceArn: id, TagKeys }),
      endpoint().untagResource,
    ]);

export const assignTags = ({ endpoint }) =>
  assign({
    Tags: pipe([
      tap(({ Arn }) => {
        assert(Arn);
      }),
      ({ Arn }) => ({ ResourceArn: Arn }),
      endpoint().listTagsForResource,
      get("Tags"),
    ]),
  });

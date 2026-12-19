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

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryControlConfig.html#tagResource-property
export const tagResource =
  ({ findId }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(findId({ live }));
      }),
      (Tags) => ({ ResourceArn: findId({ live }), Tags }),
      endpoint().tagResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryControlConfig.html#untagResource-property
export const untagResource =
  ({ findId }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(findId({ live }));
      }),
      (TagKeys) => ({ ResourceArn: findId({ live }), TagKeys }),
      endpoint().untagResource,
    ]);

export const assignTags = ({ findId, endpoint }) =>
  pipe([
    assign({
      Tags: pipe([
        (live) => ({ live }),
        findId,
        (ResourceArn) => ({ ResourceArn }),
        endpoint().listTagsForResource,
        get("Tags"),
      ]),
    }),
  ]);

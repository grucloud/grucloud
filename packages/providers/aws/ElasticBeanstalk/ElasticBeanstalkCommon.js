import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "updateTagsForResource",
  methodUnTagResource: "updateTagsForResource",
  ResourceArn: "ResourceArn",
  TagsKey: "TagsToAdd",
  UnTagsKey: "TagsToRemove",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElasticBeanstalk.html#updateTagsForResource-property
export const tagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(live);
      }),
      (TagsToAdd) => ({ ResourceArn: buildArn(live), TagsToAdd }),
      endpoint().updateTagsForResource,
    ]);
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElasticBeanstalk.html#updateTagsForResource-property
export const untagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      (TagsToRemove) => ({ ResourceArn: buildArn(live), TagsToRemove }),
      endpoint().updateTagsForResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElasticBeanstalk.html#listTagsForResource-property
export const assignTags = ({ endpoint, buildArn }) =>
  pipe([
    assign({
      Tags: pipe([
        buildArn,
        (ResourceArn) => ({ ResourceArn }),
        endpoint().listTagsForResource,
        get("TagList"),
      ]),
    }),
  ]);

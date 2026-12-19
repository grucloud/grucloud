import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp } = rubicoX;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeyList",
});

export const managedByEFS = pipe([
  get("CreatorRequestId", "x"),
  callProp("startsWith", "aws/efs/automatic-backup"),
]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#tagResource-property
export const tagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(live);
      }),
      (Tags) => ({ ResourceArn: buildArn(live), Tags }),
      endpoint().tagResource,
    ]);
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#untagResource-property
export const untagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      (TagKeyList) => ({ ResourceArn: buildArn(live), TagKeyList }),
      endpoint().untagResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Backup.html#listTags-property
export const assignTags = ({ endpoint, buildArn }) =>
  pipe([
    assign({
      Tags: pipe([
        buildArn,
        (ResourceArn) => ({ ResourceArn }),
        endpoint().listTags,
        get("Tags"),
      ]),
    }),
  ]);

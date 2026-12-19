import assert from "node:assert";
import rubico from "rubico";
const { pipe, omit, tap, assign, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp } = rubicoX;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const managedByOther = () =>
  pipe([
    tap((params) => {
      assert(true);
    }),
    get("ApiGatewayManaged"),
  ]);

export const dependencyIdApi = ({ lives, config }) =>
  pipe([
    get("ApiId"),
    tap((ApiId) => {
      assert(ApiId);
    }),
  ]);

export const ignoreErrorCodes = ["NotFoundException"];

export const buildPayloadDescriptionTags = pipe([
  tap((params) => {
    assert(true);
  }),
  assign({
    Description: pipe([
      ({ Description = "", Tags }) =>
        `${Description} tags:${JSON.stringify(Tags)}`,
      callProp("trim"),
    ]),
  }),
  omit(["Tags"]),
]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#tagResource-property
export const tagResource =
  ({ buildResourceArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      (Tags) => ({ ResourceArn: buildResourceArn(live), Tags }),
      endpoint().tagResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#untagResource-property
export const untagResource =
  ({ buildResourceArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      (TagKeys) => ({ ResourceArn: buildResourceArn(live), TagKeys }),
      endpoint().untagResource,
    ]);

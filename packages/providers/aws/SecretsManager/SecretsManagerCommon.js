import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "SecretId",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecretsManager.html#tagResource-property
export const tagResource =
  ({ endpoint }) =>
  ({ live, id }) =>
    pipe([(Tags) => ({ SecretId: id, Tags }), endpoint().tagResource]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SecretsManager.html#untagResource-property
export const untagResource =
  ({ endpoint }) =>
  ({ live, id }) =>
    pipe([(TagKeys) => ({ SecretId: id, TagKeys }), endpoint().untagResource]);

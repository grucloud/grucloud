import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get, tryCatch } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "createTags",
  methodUnTagResource: "deleteTags",
  ResourceArn: "ResourceId",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WorkSpaces.html#describeTags-property
export const assignTags = ({ buildArn, endpoint }) =>
  pipe([
    assign({
      Tags: tryCatch(
        pipe([
          buildArn,
          (ResourceId) => ({ ResourceId }),
          endpoint().describeTags,
          get("TagList"),
        ]),
        (error) => []
      ),
    }),
  ]);

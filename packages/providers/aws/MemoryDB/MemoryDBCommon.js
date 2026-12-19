import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get, tryCatch } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MemoryDB.html#listTags-property
export const assignTags = ({ buildArn, endpoint }) =>
  pipe([
    tap((params) => {
      assert(buildArn);
      assert(endpoint);
    }),
    assign({
      Tags: tryCatch(
        pipe([
          buildArn,
          (ResourceArn) => ({ ResourceArn }),
          endpoint().listTags,
          get("TagList"),
        ]),
        (error) => []
      ),
    }),
  ]);

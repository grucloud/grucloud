import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, assign } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceARN",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const assignTags = ({ endpoint, buildArn }) =>
  pipe([
    assign({
      Tags: pipe([
        buildArn,
        (ResourceARN) => ({ ResourceARN }),
        endpoint().listTagsForResource,
        get("Tags"),
      ]),
    }),
  ]);

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, assign, reduce } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "TagsToAdd",
  UnTagsKey: "TagsToRemove",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe([
    assign({
      Tags: pipe([
        buildArn,
        (ResourceArn) => ({ ResourceArn }),
        endpoint().getTags,
        get("Tags"),
      ]),
    }),
  ]);

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, eq, get, tryCatch, assign } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceName",
  TagsKey: "Tags",
  UnTagsKey: "Keys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe([
    assign({
      Tags: tryCatch(
        pipe([
          buildArn,
          (ResourceName) => ({ ResourceName }),
          endpoint().listTags,
          get("Tags"),
        ]),
        (error) => []
      ),
    }),
  ]);

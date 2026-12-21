import assert from "node:assert";
import { assign, get, objOf, pipe, tap, tryCatch } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "Arn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    assign({
      Tags: tryCatch(
        pipe(
          buildArn,
          objOf("Arn"),
          endpoint().listTagsForResource,
          get("Tags")
        ),
        (error) => []
      ),
    })
  );

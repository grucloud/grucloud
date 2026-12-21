import assert from "node:assert";
import { assign, get, objOf, pipe, tap, tryCatch } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const ignoreErrorCodes = [
  "ResourceNotFoundException",
  "AccessDeniedException",
];

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "TagList",
  UnTagsKey: "TagKeys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    assign({
      Tags: tryCatch(
        pipe(
          buildArn,
          objOf("ResourceArn"),
          endpoint().listTagsForResource,
          get("TagList")
        ),
        (error) => []
      ),
    })
  );

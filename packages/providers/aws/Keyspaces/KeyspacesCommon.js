import assert from "node:assert";
import { assign, get, objOf, pipe, tap, tryCatch } from "riocuru";

import { createTagger, toLiveTags } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tags",
  toUnTags: toLiveTags({ tagsKey: "tags", key: "key" }),
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    assign({
      tags: tryCatch(
        pipe(
          buildArn,
          objOf("resourceArn"),
          endpoint().listTagsForResource,
          get("tags")
        ),
        (error) => []
      ),
    })
  );

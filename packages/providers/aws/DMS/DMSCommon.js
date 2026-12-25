import assert from "node:assert";
import { assign, get, objOf, pipe, tap, tryCatch } from "riocuru";
import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "addTagsToResource",
  methodUnTagResource: "removeTagsFromResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const listTagsForResource = ({ endpoint, buildArn }) =>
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

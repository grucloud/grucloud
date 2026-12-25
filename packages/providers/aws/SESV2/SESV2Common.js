import { createTagger } from "../AwsTagger.js";
import { assign, get, objOf, pipe, tap, tryCatch } from "riocuru";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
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
          get("Tags")
        ),
        (error) => []
      ),
    })
  );

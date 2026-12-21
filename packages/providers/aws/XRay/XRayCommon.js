import assert from "node:assert";
import { assign, get, objOf, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceARN",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const assignTags = ({ endpoint, buildArn }) =>
  pipe(
    assign({
      Tags: pipe(
        buildArn,
        objOf("ResourceARN"),
        endpoint().listTagsForResource,
        get("Tags")
      ),
    })
  );

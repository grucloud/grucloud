import { assign, get, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const ignoreErrorCodes = ["ResourceNotFoundException"];

export const assignTags = ({ endpoint, buildArn }) =>
  pipe(
    assign({
      Tags: pipe(
        buildArn,
        (ResourceArn) => ({ ResourceArn }),
        endpoint().listTagsOfResource,
        get("Tags")
      ),
    })
  );

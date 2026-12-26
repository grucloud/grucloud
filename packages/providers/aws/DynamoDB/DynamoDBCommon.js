import { assign, get, includes, objOf, pipe } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
  // The tags are updated in the background, one request at a time
  shouldRetryOnException: pipe(
    get("error.message", ""),
    includes("Table tags are being updated")
  ),
});

export const ignoreErrorCodes = ["ResourceNotFoundException"];

export const assignTags = ({ endpoint, buildArn }) =>
  pipe(
    assign({
      Tags: pipe(
        buildArn,
        objOf("ResourceArn"),
        endpoint().listTagsOfResource,
        get("Tags")
      ),
    })
  );

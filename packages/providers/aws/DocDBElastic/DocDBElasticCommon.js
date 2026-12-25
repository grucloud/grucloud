import { assign, get, objOf, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const ignoreErrorCodes = ["ResourceNotFoundException"];

export const assignTags = ({ endpoint, buildArn }) =>
  pipe(
    assign({
      tags: pipe(
        buildArn,
        objOf("resourceArn"),
        endpoint().listTagsForResource,
        get("tags")
      ),
    })
  );

import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "addTagsToResource",
  methodUnTagResource: "removeTagsFromResource",
  ResourceArn: "ResourceId",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const assignTags = ({ endpoint, ResourceType }) =>
  assign({
    Tags: pipe(
      ({ Name }) => ({
        ResourceId: Name,
        ResourceType,
      }),
      endpoint().listTagsForResource,
      get("TagList")
    ),
  });

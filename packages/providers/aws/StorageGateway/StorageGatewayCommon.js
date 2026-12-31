import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";

import { createTagger, createTagReader } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "addTagsToResource",
  methodUnTagResource: "removeTagsFromResource",
  ResourceArn: "ResourceARN",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const assignTags = createTagReader({ ResourceArn: "ResourceARN" });

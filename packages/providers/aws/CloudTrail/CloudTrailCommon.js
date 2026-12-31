import assert from "node:assert";
import { get, pipe, tap } from "riocuru";

import { createTagger, toKeyTags } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "addTags",
  methodUnTagResource: "removeTags",
  ResourceArn: "ResourceId",
  TagsKey: "TagsList",
  UnTagsKey: "TagsList",
  toUnTags: toKeyTags,
});

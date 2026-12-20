import assert from "node:assert";

import { createTagger } from "../AwsTagger.js";
import { assign, get, pipe, tap, tryCatch } from "riocuru";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceARN",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

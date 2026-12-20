import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";
import { v4 as uuidv4 } from "uuid";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const assignClientToken = assign({
  ClientToken: uuidv4,
});

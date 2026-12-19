import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get } = rubico;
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

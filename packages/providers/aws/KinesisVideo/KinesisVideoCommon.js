import assert from "node:assert";

import { createTagger } from "../AwsTagger.js";
import rubico from "rubico";
const { pipe, tap, get, assign, tryCatch } = rubico;

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceARN",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

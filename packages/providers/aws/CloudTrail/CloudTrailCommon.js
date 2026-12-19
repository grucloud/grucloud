import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "addTags",
  methodUnTagResource: "removeTags",
  ResourceArn: "ResourceId",
  TagsKey: "TagsList",
  UnTagsKey: "TagsList",
});

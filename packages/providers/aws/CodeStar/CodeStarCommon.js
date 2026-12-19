import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, assign } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagProject",
  methodUnTagResource: "untagProject",
  ResourceArn: "id",
  TagsKey: "tags",
  UnTagsKey: "tags",
});

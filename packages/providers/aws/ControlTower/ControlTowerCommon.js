import { createTagger, createTagReader } from "../AwsTagger.js";

export const Tagger = createTagger({
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const assignTags = createTagReader({
  ResourceArn: "resourceArn",
  TagsKey: "tags",
});

import { createTagger, createTagReader } from "../AwsTagger.js";

export const Tagger = createTagger({
  ResourceArn: "ResourceARN",
  TagsKey: "ResourceTags",
  UnTagsKey: "ResourceTagKeys",
});

export const assignTags = createTagReader({
  ResourceArn: "ResourceARN",
  field: "ResourceTags",
});

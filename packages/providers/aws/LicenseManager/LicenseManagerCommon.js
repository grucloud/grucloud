import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";

import { createTagger, createTagReader } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const ignoreErrorCodes = [
  "ResourceNotFoundException",
  "InvalidParameterValueException",
  "ValidationException",
];

export const assignTags = createTagReader();

import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";
import { v4 as uuidv4 } from "uuid";

import { createTagger } from "../AwsTagger.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Athena.html

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceARN",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const ignoreErrorCodes = [
  "ResourceNotFoundException",
  "InvalidRequestException",
];

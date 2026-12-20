import assert from "node:assert";
import { eq, find, get, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceId",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const dependencyIdFileSystem =
  ({ lives, config }) =>
  (live) =>
    pipe(
      lives.getByType({
        type: "FileSystem",
        group: "EFS",
        providerName: config.providerName,
      }),
      find(eq(get("live.FileSystemId"), live.FileSystemId)),
      get("id")
    )();

export const ignoreErrorCodes = ["FileSystemNotFound"];

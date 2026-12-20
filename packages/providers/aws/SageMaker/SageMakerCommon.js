import assert from "node:assert";
import { assign, callProp, get, last, pipe, tap, tryCatch } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "addTags",
  methodUnTagResource: "deleteTags",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    assign({
      Tags: tryCatch(
        pipe(
          buildArn,
          (ResourceARN) => ({ ResourceARN }),
          endpoint().listTags,
          get("Tags")
        ),
        (error) => []
      ),
    })
  );

export const ignoreErrorCodes = ["ResourceNotFound"];

export const arnToId = (service) =>
  pipe(callProp("split", `${service}/`), last);

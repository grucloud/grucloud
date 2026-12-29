import assert from "node:assert";
import {
  assign,
  get,
  last,
  objOf,
  pipe,
  tap,
  tryCatch,
  split,
} from "riocuru";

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
        pipe(buildArn, objOf("ResourceARN"), endpoint().listTags, get("Tags")),
        (error) => []
      ),
    })
  );

export const ignoreErrorCodes = ["ResourceNotFound"];

export const arnToId = (service) =>
  pipe(split(`${service}/`), last);

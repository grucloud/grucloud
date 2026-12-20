import assert from "node:assert";
import { assign, get, pipe, tap, tryCatch } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "Resource",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaStore.html#listTagsForResource-property
export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assign({
      Tags: tryCatch(
        pipe(
          buildArn,
          (Resource) => ({ Resource }),
          endpoint().listTagsForResource,
          get("Tags")
        ),
        (error) =>
          pipe(
            tap((params) => {
              assert(error);
            }),
            () => []
          )()
      ),
    })
  );

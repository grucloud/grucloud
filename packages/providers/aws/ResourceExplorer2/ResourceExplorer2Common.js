import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  // Tags is upper case and tagKeys is lowercase, go figure
  TagsKey: "Tags",
  UnTagsKey: "tagKeys",
});

export const assignTags = ({ endpoint, buildArn }) =>
  pipe(
    assign({
      Tags: pipe(
        buildArn,
        tap((resourceArn) => {
          assert(resourceArn);
        }),
        (resourceArn) => ({ resourceArn }),
        endpoint().listTagsForResource,
        get("Tags")
      ),
    })
  );

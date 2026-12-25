import assert from "node:assert";
import { assign, get, objOf, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tag",
  methodUnTagResource: "untag",
  ResourceArn: "Arn",
  TagsKey: "Tags",
  UnTagsKey: "Keys",
});

export const assignTags = ({ endpoint, buildArn }) =>
  pipe(
    assign({
      Tags: pipe(
        tap((Arn) => {
          assert(Arn);
        }),
        buildArn(),
        tap((Arn) => {
          assert(Arn);
        }),
        objOf("Arn"),
        endpoint().getTags,
        get("Tags")
      ),
    })
  );

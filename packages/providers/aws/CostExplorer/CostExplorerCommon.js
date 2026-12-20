import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";
import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "ResourceTags",
  UnTagsKey: "ResourceTagKeys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    assign({
      Tags: pipe(
        buildArn(),
        (ResourceArn) => ({ ResourceArn }),
        endpoint().listTagsForResource,
        get("ResourceTags")
      ),
    })
  );

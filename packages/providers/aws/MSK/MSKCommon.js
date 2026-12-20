import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kafka.html#listTagsForResource-property
export const assignTags = ({ endpoint }) =>
  pipe(
    assign({
      Tags: pipe(
        ({ ARN }) => ({ ResourceArn: ARN }),
        endpoint().listTags,
        get("Tags")
      ),
    })
  );

import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRServerless.html#listTagsForResource-property
export const assignTags = ({ endpoint }) =>
  pipe(
    assign({
      Tags: pipe(
        ({ ARN }) => ({ resourceArn: ARN }),
        endpoint().listTagsForResource,
        get("tags")
      ),
    })
  );

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, assign, pick } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagDeliveryStream",
  methodUnTagResource: "untagDeliveryStream",
  ResourceArn: "DeliveryStreamName",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Kinesis.html#listTagsForDeliveryStream-property
export const assignTags = ({ endpoint }) =>
  pipe([
    assign({
      Tags: pipe([
        pick(["DeliveryStreamName"]),
        endpoint().listTagsForDeliveryStream,
        get("Tags"),
      ]),
    }),
  ]);

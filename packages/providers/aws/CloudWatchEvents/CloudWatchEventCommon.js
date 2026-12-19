import rubico from "rubico";
const { pipe, get } = rubico;
import { createEndpoint } from "../AwsCommon.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceARN",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const ignoreErrorCodes = ["ResourceNotFoundException"];

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchEvents.html#tagResource-property
export const tagResource =
  ({ cloudWatchEvents }) =>
  ({ live, id }) =>
    pipe([
      (Tags) => ({ ResourceARN: id, Tags }),
      cloudWatchEvents().tagResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchEvents.html#untagResource-property
export const untagResource =
  ({ cloudWatchEvents }) =>
  ({ live, id }) =>
    pipe([
      (TagKeys) => ({ ResourceARN: id, TagKeys }),
      cloudWatchEvents().untagResource,
    ]);

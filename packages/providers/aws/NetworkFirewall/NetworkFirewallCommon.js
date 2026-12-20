import { eq, get, omit, pipe, when } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkFirewall.html#tagResource-property
export const tagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe((Tags) => ({ ResourceArn: id, Tags }), endpoint().tagResource);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkFirewall.html#untagResource-property
export const untagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe((TagKeys) => ({ ResourceArn: id, TagKeys }), endpoint().untagResource);

// put it in decorate
export const omitEncryptionConfiguration = when(
  eq(get("EncryptionConfiguration.Type"), "AWS_OWNED_KMS_KEY"),
  omit(["EncryptionConfiguration"])
);

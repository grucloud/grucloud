import { get, map, objOf, pipe } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "addTagsToCertificate",
  methodUnTagResource: "removeTagsFromCertificate",
  ResourceArn: "CertificateArn",
  TagsKey: "Tags",
  UnTagsKey: "Tags",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACM.html#addTagsToCertificate-property
export const tagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe(
      (Tags) => ({ CertificateArn: id, Tags }),
      endpoint().addTagsToCertificate
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACM.html#removeTagsFromCertificate-property
export const untagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe(
      map(objOf("Key")),
      (Tags) => ({ CertificateArn: id, Tags }),
      endpoint().removeTagsFromCertificate
    );

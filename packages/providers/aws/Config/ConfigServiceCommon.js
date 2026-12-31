import {
  assign,
  defaultsDeep,
  first,
  get,
  objOf,
  pipe,
  tryCatch,
  when,
} from "riocuru";
import * as Json2yaml from "@grucloud/core/cli/json2yaml.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#listTagsForResource-property
export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    assign({
      Tags: tryCatch(
        pipe(
          buildArn,
          objOf("ResourceArn"),
          endpoint().listTagsForResource,
          get("Tags")
        ),
        (error) => []
      ),
    })
  );
export const conformancePackdependencies = {
  stack: {
    type: "Stack",
    group: "CloudFormation",
    parent: true,
    dependsOnTypeOnly: true,
  },
  s3BucketDelivery: {
    type: "Bucket",
    group: "S3",
    dependencyId: ({ lives, config }) => pipe(get("DeliveryS3Bucket")),
  },
  s3BucketTemplate: {
    type: "Bucket",
    group: "S3",
    dependencyId: ({ lives, config }) => pipe(get("TemplateS3Uri")),
  },
};

// The status of a conformance pack, which AWS gives with another operation
export const readConformanceStatus =
  ({ method, field, pickNames }) =>
  ({ endpoint }) =>
  (live) =>
    pipe(
      live,
      pickNames,
      endpoint()[method],
      get(field),
      first,
      defaultsDeep(live)
    );

// AWS wants the template as a string. A pack may have its template on S3 instead.
export const stringifyTemplate = when(
  get("TemplateBody"),
  assign({ TemplateBody: pipe(get("TemplateBody"), Json2yaml.stringify) })
);

import { assign, eq, get, not, objOf, pipe, tap, tryCatch } from "riocuru";

import Logger from "@grucloud/core/logger.js";

import { createTagger } from "../AwsTagger.js";

const defaultLogger = Logger({ prefix: "GlobalAccelerator" });

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

const isDeleted = eq(get("name"), "AcceleratorNotFoundException");

const logTagsError =
  ({ logger, live }) =>
  (error) =>
    logger.error(
      `listTagsForResource ${live.AcceleratorArn}, the tags are ignored: ${error.name}: ${error.message}`
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GlobalAccelerator.html#listTagsForResource-property
export const assignTags = ({ buildArn, endpoint, logger = defaultLogger }) =>
  assign({
    Tags: tryCatch(
      pipe(
        buildArn,
        objOf("ResourceArn"),
        endpoint().listTagsForResource,
        get("Tags")
      ),
      (error, live) =>
        pipe(
          error,
          tap.if(not(isDeleted), logTagsError({ logger, live })),
          () => []
        )
    ),
  });

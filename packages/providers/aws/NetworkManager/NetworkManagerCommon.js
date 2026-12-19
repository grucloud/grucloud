import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, assign, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { prepend } = rubicoX;

import { arnFromId } from "../AwsCommon.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceArn",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

// https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsnetworkmanager.html
export const assignArnAttachment = ({ config }) =>
  assign({
    Arn: pipe([
      get("AttachmentId"),
      prepend("attachment/"),
      arnFromId({ service: "ec2", config }),
    ]),
  });

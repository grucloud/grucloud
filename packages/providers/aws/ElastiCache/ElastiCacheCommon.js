import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get, tryCatch, map } = rubico;
import { compareAws } from "../AwsCommon.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "addTagsToResource",
  methodUnTagResource: "removeTagsFromResource",
  ResourceArn: "ResourceName",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

const tagsKey = "Tags";
export { tagsKey };

export const compare = compareAws({ tagsKey, key: "Key" });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#addTagsToResource-property
export const tagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      tap((params) => {
        assert(live);
      }),
      (Tags) => ({ ResourceName: buildArn(live), Tags }),
      endpoint().addTagsToResource,
    ]);
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#removeTagsFromResource-property
export const untagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe([
      (TagKeys) => ({ ResourceName: buildArn(live), TagKeys }),
      endpoint().removeTagsFromResource,
    ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElastiCache.html#listTagsForResource-property
export const assignTags = ({ endpoint, buildArn }) =>
  pipe([
    assign({
      Tags: tryCatch(
        pipe([
          buildArn,
          (ResourceName) => ({ ResourceName }),
          endpoint().listTagsForResource,
          get("TagList"),
        ]),
        (error) => pipe([() => []])()
      ),
    }),
  ]);

export const cloudWatchLogGroupsDeps = {
  cloudWatchLogGroups: {
    type: "LogGroup",
    group: "CloudWatchLogs",
    list: true,
    dependencyIds: ({ lives, config }) =>
      pipe([
        get("LogDeliveryConfigurations"),
        map(
          pipe([
            get("DestinationDetails.CloudWatchLogsDetails.LogGroup"),
            lives.getByName({
              providerName: config.providerName,
              type: "LogGroup",
              group: "CloudWatchLogs",
            }),
            get("id"),
          ])
        ),
      ]),
  },
};

export const firehoseDeliveryStreamsDeps = {
  firehoseDeliveryStreams: {
    type: "DeliveryStream",
    group: "Firehose",
    list: true,
    dependencyIds: ({ lives, config }) =>
      pipe([
        get("LogDeliveryConfigurations"),
        map(
          pipe([
            get("DestinationDetails.KinesisFirehoseDetails.DeliveryStream"),
            lives.getByName({
              type: "DeliveryStream",
              group: "Firehose",
              providerConfig: config.providerConfig,
            }),
            get("id"),
          ])
        ),
      ]),
  },
};

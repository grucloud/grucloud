import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, assign, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp, find } = rubicoX;
import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceARN",
  TagsKey: "Tags",
  UnTagsKey: "TagKeys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe([
    assign({
      Tags: tryCatch(
        pipe([
          buildArn,
          (ResourceARN) => ({ ResourceARN }),
          endpoint().listTagsForResource,
          get("Tags"),
        ]),
        (error) => []
      ),
    }),
  ]);
export const dependenciesSnsAlarms = {
  snsTopicAlarmActions: {
    type: "Topic",
    group: "SNS",
    dependencyId: ({ lives, config }) =>
      pipe([get("AlarmActions"), find(callProp("startsWith", "arn:aws:sns"))]),
  },
  snsTopicOKActions: {
    type: "Topic",
    group: "SNS",
    dependencyId: ({ lives, config }) =>
      pipe([get("OKActions"), find(callProp("startsWith", "arn:aws:sns"))]),
  },
  snsTopicInsufficientDataActions: {
    type: "Topic",
    group: "SNS",
    dependencyId: ({ lives, config }) =>
      pipe([
        get("InsufficientDataActions"),
        find(callProp("startsWith", "arn:aws:sns")),
      ]),
  },
};

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, assign } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const assignTags = ({ endpoint, buildArn }) =>
  pipe([
    assign({
      tags: pipe([
        buildArn(),
        tap((resourceArn) => {
          assert(resourceArn);
        }),
        (resourceArn) => ({ resourceArn: resourceArn }),
        endpoint().listTagsForResource,
        get("tags"),
      ]),
    }),
  ]);

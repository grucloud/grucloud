import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get, tryCatch } = rubico;
import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe([
    assign({
      tags: tryCatch(
        pipe([
          buildArn,
          (resourceArn) => ({ resourceArn }),
          endpoint().listTagsForResource,
          get("tags"),
        ]),
        (error) => []
      ),
    }),
  ]);

export const omitPropertiesMesh = ["metadata", "status", "meshName"];

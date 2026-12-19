import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, not, eq } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceShareArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const managedByOtherAccount = ({ config }) =>
  pipe([
    tap((params) => {
      assert(config);
      assert(config.accountId());
    }),
    not(eq(get("owningAccountId"), config.accountId())),
  ]);

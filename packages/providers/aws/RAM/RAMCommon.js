import assert from "node:assert";
import { eq, get, not, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceShareArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const managedByOtherAccount = ({ config }) =>
  pipe(
    tap((params) => {
      assert(config);
      assert(config.accountId());
    }),
    not(eq(get("owningAccountId"), config.accountId()))
  );

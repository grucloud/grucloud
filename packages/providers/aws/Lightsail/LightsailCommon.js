import assert from "node:assert";
import { evolve, pipe, tap } from "riocuru";
import { replaceAccountAndRegion } from "../AwsCommon.js";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceName",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const filterLiveDefault = ({ lives, providerConfig }) =>
  pipe(
    evolve({
      availabilityZone: replaceAccountAndRegion({ lives, providerConfig }),
    })
  );

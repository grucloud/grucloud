import assert from "node:assert";
import { assign, get, pipe, tap } from "riocuru";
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
    assign({
      availabilityZone: pipe(
        get("availabilityZone"),
        replaceAccountAndRegion({ lives, providerConfig })
      ),
    })
  );

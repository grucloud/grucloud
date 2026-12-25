import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { RbinRule } from "./RbinRule.js";

const GROUP = "Rbin";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    //
    RbinRule({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

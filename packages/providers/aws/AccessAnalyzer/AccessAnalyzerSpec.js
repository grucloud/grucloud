import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "AccessAnalyzer";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { AccessAnalyzerAnalyzer } from "./AccessAnalyzerAnalyzer.js";
import { AccessAnalyzerArchiveRule } from "./AccessAnalyzerArchiveRule.js";

export default pipe(
  () => [
    //
    AccessAnalyzerAnalyzer({}),
    AccessAnalyzerArchiveRule({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);

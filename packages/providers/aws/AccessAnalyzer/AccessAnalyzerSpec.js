import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

const GROUP = "AccessAnalyzer";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost();

import { AccessAnalyzerAnalyzer } from "./AccessAnalyzerAnalyzer.js";
import { AccessAnalyzerArchiveRule } from "./AccessAnalyzerArchiveRule.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    AccessAnalyzerAnalyzer,
    AccessAnalyzerArchiveRule,
  ]),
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

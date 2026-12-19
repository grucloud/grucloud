import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "AccessAnalyzer";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { AccessAnalyzerAnalyzer } from "./AccessAnalyzerAnalyzer.js";
import { AccessAnalyzerArchiveRule } from "./AccessAnalyzerArchiveRule.js";

export default pipe([
  () => [
    //
    AccessAnalyzerAnalyzer({}),
    AccessAnalyzerArchiveRule({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);

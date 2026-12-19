import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "Aps";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { AmpAlertManagerDefinition } from "./AmpAlertManagerDefinition.js";
import { AmpRuleGroupsNamespace } from "./AmpRuleGroupsNamespace.js";
import { AmpWorkspace } from "./AmpWorkspace.js";

export default pipe([
  () => [
    //
    AmpAlertManagerDefinition({}),
    AmpRuleGroupsNamespace({}),
    AmpWorkspace({}),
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

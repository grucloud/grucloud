import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

const GROUP = "Aps";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { AmpAlertManagerDefinition } from "./AmpAlertManagerDefinition.js";
import { AmpRuleGroupsNamespace } from "./AmpRuleGroupsNamespace.js";
import { AmpWorkspace } from "./AmpWorkspace.js";

export default pipe(
  () => [
    //
    AmpAlertManagerDefinition({}),
    AmpRuleGroupsNamespace({}),
    AmpWorkspace({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
        tagsKey,
      })
    )
  )
);

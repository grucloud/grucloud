import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { WAFV2IPSet } from "./WAFV2IPSet.js";
import { WAFV2LoggingConfiguration } from "./WAFV2LoggingConfiguration.js";

import { WAFV2RegexPatternSet } from "./WAFV2RegexPatternSet.js";
import { WAFV2RuleGroup } from "./WAFV2RuleGroup.js";
import { WAFV2WebACL } from "./WAFV2WebAcl.js";
import { WAFV2WebACLCloudFront } from "./WAFV2WebACLCloudFront.js";

import { WAFV2WebACLAssociation } from "./WAFV2WebAclAssociation.js";

const GROUP = "WAFv2";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey });

import { createAwsService } from "../AwsService.js";

export default pipe([
  () => [
    WAFV2IPSet({ compare }),
    WAFV2LoggingConfiguration({ compare }),
    WAFV2RuleGroup({}),
    WAFV2RegexPatternSet({ compare }),
    WAFV2WebACL({ compare }),
    WAFV2WebACLCloudFront({ compare }),
    WAFV2WebACLAssociation({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);

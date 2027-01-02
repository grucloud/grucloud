import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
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
const cost = createCost(import.meta.dirname);

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    WAFV2IPSet,
    WAFV2LoggingConfiguration,
    WAFV2RuleGroup,
    WAFV2RegexPatternSet,
    WAFV2WebACL,
    WAFV2WebACLCloudFront,
    WAFV2WebACLAssociation,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

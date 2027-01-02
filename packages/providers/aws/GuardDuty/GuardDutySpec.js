import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/GuardDuty.html

import { GuardDutyDetector } from "./GuardDutyDetector.js";
import { GuardDutyFilter } from "./GuardDutyFilter.js";
//const { GuardDutyInviteAccepter } = require("./GuardDutyInviteAccepter");
import { GuardDutyIPSet } from "./GuardDutyIPSet.js";
import { GuardDutyMember } from "./GuardDutyMember.js";
import { GuardDutyOrganizationAdminAccount } from "./GuardDutyOrganizationAdminAccount.js";
import { GuardDutyOrganizationConfiguration } from "./GuardDutyOrganizationConfiguration.js";
import { GuardDutyPublishingDestination } from "./GuardDutyPublishingDestination.js";
import { GuardDutyThreatIntelSet } from "./GuardDutyThreatIntelSet.js";

const GROUP = "GuardDuty";

const compare = compareAws({});
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    GuardDutyDetector,
    GuardDutyFilter,
    // GuardDutyInviteAccepter({})
    GuardDutyIPSet,
    GuardDutyMember,
    GuardDutyOrganizationAdminAccount,
    GuardDutyOrganizationConfiguration,
    GuardDutyPublishingDestination,
    GuardDutyThreatIntelSet,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);

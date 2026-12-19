import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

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

export default pipe([
  () => [
    GuardDutyDetector({ compare }),
    GuardDutyFilter({ compare }),
    // GuardDutyInviteAccepter({})
    GuardDutyIPSet({ compare }),
    GuardDutyMember({ compare }),
    GuardDutyOrganizationAdminAccount({ compare }),
    GuardDutyOrganizationConfiguration({}),
    GuardDutyPublishingDestination({}),
    GuardDutyThreatIntelSet({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);

import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "SecurityHub";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { SecurityHubAccount } from "./SecurityHubAccount.js";
import { SecurityHubActionTarget } from "./SecurityHubActionTarget.js";
import { SecurityHubFindingAggregator } from "./SecurityHubFindingAggregator.js";

import { SecurityHubInsight } from "./SecurityHubInsight.js";
import { SecurityHubInviteAccepter } from "./SecurityHubInviteAccepter.js";

import { SecurityHubMember } from "./SecurityHubMember.js";

import { SecurityHubOrganizationAdminAccount } from "./SecurityHubOrganizationAdminAccount.js";

import { SecurityHubOrganizationConfiguration } from "./SecurityHubOrganizationConfiguration.js";

import { SecurityHubProductSubscription } from "./SecurityHubProductSubscription.js";

import { SecurityHubStandardsControl } from "./SecurityHubStandardsControl.js";

import { SecurityHubStandardsSubscription } from "./SecurityHubStandardsSubscription.js";

export default pipe([
  () => [
    SecurityHubAccount({}),
    SecurityHubActionTarget({}),
    SecurityHubFindingAggregator({}),
    SecurityHubInsight({}),
    SecurityHubInviteAccepter({}),
    SecurityHubMember({}),
    SecurityHubOrganizationAdminAccount({}),
    SecurityHubOrganizationConfiguration({}),
    SecurityHubProductSubscription({}),
    SecurityHubStandardsControl({}),
    SecurityHubStandardsSubscription({}),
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

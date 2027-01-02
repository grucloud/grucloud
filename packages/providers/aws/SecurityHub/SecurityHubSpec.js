import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "SecurityHub";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost();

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

export default pipe(
  () => ({ compare, cost }),
  all([
    SecurityHubAccount,
    SecurityHubActionTarget,
    SecurityHubFindingAggregator,
    SecurityHubInsight,
    SecurityHubInviteAccepter,
    SecurityHubMember,
    SecurityHubOrganizationAdminAccount,
    SecurityHubOrganizationConfiguration,
    SecurityHubProductSubscription,
    SecurityHubStandardsControl,
    SecurityHubStandardsSubscription,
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

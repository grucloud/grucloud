import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html

import { DetectiveGraph } from "./DetectiveGraph.js";
import { DetectiveInvitationAccepter } from "./DetectiveInvitationAccepter.js";
import { DetectiveMember } from "./DetectiveMember.js";
import { DetectiveOrganizationAdminAccount } from "./DetectiveOrganizationAdminAccount.js";
import { DetectiveOrganizationConfiguration } from "./DetectiveOrganizationConfiguration.js";

const GROUP = "Detective";

const compare = compareAws({});
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    DetectiveGraph,
    DetectiveInvitationAccepter,
    DetectiveMember,
    DetectiveOrganizationAdminAccount,
    DetectiveOrganizationConfiguration,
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

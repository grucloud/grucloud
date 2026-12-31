import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html

import { DetectiveGraph } from "./DetectiveGraph.js";
import { DetectiveInvitationAccepter } from "./DetectiveInvitationAccepter.js";
import { DetectiveMember } from "./DetectiveMember.js";
import { DetectiveOrganizationAdminAccount } from "./DetectiveOrganizationAdminAccount.js";
import { DetectiveOrganizationConfiguration } from "./DetectiveOrganizationConfiguration.js";

const GROUP = "Detective";

const compare = compareAws({});

export default pipe(
  () => [
    //
    DetectiveGraph({ compare }),
    DetectiveInvitationAccepter({}),
    DetectiveMember({}),
    DetectiveOrganizationAdminAccount({}),
    DetectiveOrganizationConfiguration({}),
  ],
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

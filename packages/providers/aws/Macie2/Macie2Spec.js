import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Macie2.html

import { Macie2Account } from "./Macie2Account.js";
import { Macie2AllowList } from "./Macie2AllowList.js";

import { Macie2ClassificationExportConfiguration } from "./Macie2ClassificationExportConfiguration.js";
import { Macie2ClassificationJob } from "./Macie2ClassificationJob.js";
import { Macie2CustomDataIdentifier } from "./Macie2CustomDataIdentifier.js";
import { Macie2FindingsFilter } from "./Macie2FindingsFilter.js";
import { Macie2InvitationAccepter } from "./Macie2InvitationAccepter.js";
import { Macie2Member } from "./Macie2Member.js";
import { Macie2OrganizationAdminAccount } from "./Macie2OrganizationAdminAccount.js";

const GROUP = "Macie2";

const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    Macie2Account,
    Macie2AllowList,
    Macie2ClassificationExportConfiguration,
    Macie2ClassificationJob,
    Macie2CustomDataIdentifier,
    Macie2FindingsFilter,
    Macie2InvitationAccepter,
    Macie2Member,
    Macie2OrganizationAdminAccount,
  ]),
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
      tagsKey,
    })
  )
);

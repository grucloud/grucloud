import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html

import { AuditManagerAccountRegistration } from "./AuditManagerAccountRegistration.js";
import { AuditManagerAssessment } from "./AuditManagerAssessment.js";
import { AuditManagerAssessmentDelegation } from "./AuditManagerAssessmentDelegation.js";

import { AuditManagerAssessmentReport } from "./AuditManagerAssessmentReport.js";
import { AuditManagerControl } from "./AuditManagerControl.js";
import { AuditManagerAssessmentFramework } from "./AuditManagerAssessmentFramework.js";
import { AuditManagerAssessmentFrameworkShare } from "./AuditManagerAssessmentFrameworkShare.js";
import { AuditManagerSettings } from "./AuditManagerSettings.js";
import { AuditManagerOrganizationAdminAccount } from "./AuditManagerOrganizationAdminAccount.js";

const GROUP = "AuditManager";
const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    AuditManagerAccountRegistration,
    AuditManagerAssessment,
    AuditManagerAssessmentDelegation,
    AuditManagerAssessmentReport,
    AuditManagerControl,
    AuditManagerAssessmentFramework,
    AuditManagerAssessmentFrameworkShare,
    AuditManagerSettings,
    AuditManagerOrganizationAdminAccount,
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

import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html
import { QuickSightAccountSubscription } from "./QuickSightAccountSubscription.js";
import { QuickSightAnalysis } from "./QuickSightAnalysis.js";
import { QuickSightDashboard } from "./QuickSightDashboard.js";
import { QuickSightDataSet } from "./QuickSightDataSet.js";
import { QuickSightDataSource } from "./QuickSightDataSource.js";
import { QuickSightFolder } from "./QuickSightFolder.js";
import { QuickSightFolderMembership } from "./QuickSightFolderMembership.js";
import { QuickSightIAMPolicyAssignment } from "./QuickSightIAMPolicyAssignment.js";
import { QuickSightIngestion } from "./QuickSightIngestion.js";
import { QuickSightGroup } from "./QuickSightGroup.js";
import { QuickSightGroupMembership } from "./QuickSightGroupMembership.js";
import { QuickSightRefreshSchedule } from "./QuickSightRefreshSchedule.js";
import { QuickSightTemplate } from "./QuickSightTemplate.js";
import { QuickSightTemplateAlias } from "./QuickSightTemplateAlias.js";
import { QuickSightTheme } from "./QuickSightTheme.js";
//const { QuickSightTopic } = require("./QuickSightTopic");
//const { QuickSightTopicPermission } = require("./QuickSightTopicPermission");

import { QuickSightUser } from "./QuickSightUser.js";
import { QuickSightVPCConnection } from "./QuickSightVPCConnection.js";

const GROUP = "QuickSight";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    QuickSightAccountSubscription,
    QuickSightAnalysis,
    QuickSightDashboard,
    QuickSightDataSet,
    QuickSightDataSource,
    QuickSightFolder,
    QuickSightFolderMembership,
    QuickSightIAMPolicyAssignment,
    QuickSightIngestion,
    QuickSightGroup,
    QuickSightGroupMembership,
    QuickSightRefreshSchedule,
    QuickSightTemplate,
    QuickSightTemplateAlias,
    QuickSightTheme,
    //QuickSightTopic({}),
    //QuickSightTopicPermission({}),

    QuickSightUser,
    QuickSightVPCConnection,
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

import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html
import { AppStreamAppBlock } from "./AppStreamAppBlock.js";
import { AppStreamApplication } from "./AppStreamApplication.js";
import { AppStreamDirectoryConfig } from "./AppStreamDirectoryConfig.js";
import { AppStreamEntitlement } from "./AppStreamEntitlement.js";
import { AppStreamFleet } from "./AppStreamFleet.js";
import { AppStreamImageBuilder } from "./AppStreamImageBuilder.js";
import { AppStreamStack } from "./AppStreamStack.js";
import { AppStreamUser } from "./AppStreamUser.js";
import { AppStreamUserStackAssociation } from "./AppStreamUserStackAssociation.js";
import { AppStreamUsageReportSubscription } from "./AppStreamUsageReportSubscription.js";

const GROUP = "AppStream";
const tagsKey = "Tags";

const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    AppStreamAppBlock,
    AppStreamApplication,
    AppStreamDirectoryConfig,
    AppStreamEntitlement,
    AppStreamFleet,
    AppStreamImageBuilder,
    AppStreamStack,
    AppStreamUser,
    AppStreamUsageReportSubscription,
    AppStreamUserStackAssociation,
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

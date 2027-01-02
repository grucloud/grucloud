import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html
import { FMSAdminAccount } from "./FMSAdminAccount.js";
import { FMSNotificationChannel } from "./FMSNotificationChannel.js";
import { FMSPolicy } from "./FMSPolicy.js";
import { FMSProtocolsList } from "./FMSProtocolsList.js";

const GROUP = "FMS";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    FMSAdminAccount,
    FMSNotificationChannel,
    FMSPolicy,
    FMSProtocolsList,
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

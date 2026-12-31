import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html
import { FMSAdminAccount } from "./FMSAdminAccount.js";
import { FMSNotificationChannel } from "./FMSNotificationChannel.js";
import { FMSPolicy } from "./FMSPolicy.js";
import { FMSProtocolsList } from "./FMSProtocolsList.js";

const GROUP = "FMS";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    //
    FMSAdminAccount({}),
    FMSNotificationChannel({}),
    FMSPolicy({}),
    FMSProtocolsList({}),
  ],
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

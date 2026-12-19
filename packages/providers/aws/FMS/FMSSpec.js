import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html
import { FMSAdminAccount } from "./FMSAdminAccount.js";
import { FMSNotificationChannel } from "./FMSNotificationChannel.js";
import { FMSPolicy } from "./FMSPolicy.js";
import { FMSProtocolsList } from "./FMSProtocolsList.js";

const GROUP = "FMS";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe([
  () => [
    //
    FMSAdminAccount({}),
    FMSNotificationChannel({}),
    FMSPolicy({}),
    FMSProtocolsList({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);

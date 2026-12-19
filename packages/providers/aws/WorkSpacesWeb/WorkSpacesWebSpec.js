import assert from "node:assert";
import rubico from "rubico";
const { pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { WorkSpacesWebBrowserSettings } from "./WorkSpacesWebBrowserSettings.js";
import { WorkSpacesWebIdentityProvider } from "./WorkSpacesWebIdentityProvider.js";
import { WorkSpacesWebNetworkSettings } from "./WorkSpacesWebNetworkSettings.js";
import { WorkSpacesWebPortal } from "./WorkSpacesWebPortal.js";
import { WorkSpacesWebTrustStore } from "./WorkSpacesWebTrustStore.js";
import { WorkSpacesWebUserAccessLoggingSettings } from "./WorkSpacesWebUserAccessLoggingSettings.js";
import { WorkSpacesWebUserSettings } from "./WorkSpacesWebUserSettings.js";

//  https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SQS.html

const GROUP = "WorkSpacesWeb";
const tagsKey = "tags";
// NOTE:  tags is lowercase and Key uppercase
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe([
  () => [
    WorkSpacesWebBrowserSettings({}),
    WorkSpacesWebIdentityProvider({}),
    WorkSpacesWebNetworkSettings({}),
    WorkSpacesWebPortal({}),
    WorkSpacesWebTrustStore({}),
    WorkSpacesWebUserAccessLoggingSettings({}),
    WorkSpacesWebUserSettings({}),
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

import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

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

export default pipe(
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
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

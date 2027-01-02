import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { LicenseManagerAssociation } from "./LicenseManagerAssociation.js";
import { LicenseManagerGrant } from "./LicenseManagerGrant.js";
import { LicenseManagerGrantAccepter } from "./LicenseManagerGrantAccepter.js";
import { LicenseManagerLicense } from "./LicenseManagerLicense.js";
import { LicenseManagerLicenseConfiguration } from "./LicenseManagerLicenseConfiguration.js";

//  https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SQS.html
const GROUP = "LicenseManager";
const tagsKey = "Tags";

const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    LicenseManagerAssociation({}),
    LicenseManagerGrant({}),
    LicenseManagerGrantAccepter({}),
    LicenseManagerLicense({}),
    LicenseManagerLicenseConfiguration({}),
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

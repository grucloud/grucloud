import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Xray.html

import { XRayEncryptionConfig } from "./XRayEncryptionConfig.js";
import { XRayGroup } from "./XRayGroup.js";
import { XRayResourcePolicy } from "./XRayResourcePolicy.js";
import { XRaySamplingRule } from "./XRaySamplingRule.js";

const GROUP = "XRay";

const compare = compareAws({});

export default pipe(
  () => [
    XRayEncryptionConfig({ compare }),
    XRayGroup({ compare }),
    XRayResourcePolicy({ compare }),
    XRaySamplingRule({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

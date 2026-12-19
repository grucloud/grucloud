import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Xray.html

import { XRayEncryptionConfig } from "./XRayEncryptionConfig.js";
import { XRayGroup } from "./XRayGroup.js";
import { XRayResourcePolicy } from "./XRayResourcePolicy.js";
import { XRaySamplingRule } from "./XRaySamplingRule.js";

const GROUP = "XRay";

const compare = compareAws({});

export default pipe([
  () => [
    XRayEncryptionConfig({ compare }),
    XRayGroup({ compare }),
    XRayResourcePolicy({ compare }),
    XRaySamplingRule({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);

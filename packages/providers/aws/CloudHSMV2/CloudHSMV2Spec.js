import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudHSMV2.html

import { CloudHSMV2Cluster } from "./CloudHSMV2Cluster.js";
import { CloudHSMV2Hsm } from "./CloudHSMV2Hsm.js";

const GROUP = "CloudHSMV2";

const compare = compareAws({});

export default pipe([
  () => [CloudHSMV2Cluster({}), CloudHSMV2Hsm({})],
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

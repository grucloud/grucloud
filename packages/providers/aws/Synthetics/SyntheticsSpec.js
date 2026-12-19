import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Synthetics.html

import { SyntheticsCanary } from "./SyntheticsCanary.js";
import { SyntheticsGroup } from "./SyntheticsGroup.js";

const GROUP = "Synthetics";

const compare = compareAws({});

export default pipe([
  () => [
    //
    SyntheticsCanary({ compare }),
    SyntheticsGroup({ compare }),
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

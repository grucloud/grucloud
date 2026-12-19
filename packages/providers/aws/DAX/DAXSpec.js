import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html

import { DAXCluster } from "./DAXCluster.js";
import { DAXParameterGroup } from "./DAXParameterGroup.js";
import { DAXSubnetGroup } from "./DAXSubnetGroup.js";

const GROUP = "DAX";

const compare = compareAws({});

export default pipe([
  () => [
    //
    DAXCluster({ compare }),
    DAXParameterGroup({}),
    DAXSubnetGroup({}),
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

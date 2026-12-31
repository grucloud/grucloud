import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html

import { DAXCluster } from "./DAXCluster.js";
import { DAXParameterGroup } from "./DAXParameterGroup.js";
import { DAXSubnetGroup } from "./DAXSubnetGroup.js";

const GROUP = "DAX";

const compare = compareAws({});

export default pipe(
  () => [
    //
    DAXCluster({ compare }),
    DAXParameterGroup({}),
    DAXSubnetGroup({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);

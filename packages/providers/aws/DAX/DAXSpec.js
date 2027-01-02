import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DAX.html

import { DAXCluster } from "./DAXCluster.js";
import { DAXParameterGroup } from "./DAXParameterGroup.js";
import { DAXSubnetGroup } from "./DAXSubnetGroup.js";

const GROUP = "DAX";

const compare = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([DAXCluster, DAXParameterGroup, DAXSubnetGroup]),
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

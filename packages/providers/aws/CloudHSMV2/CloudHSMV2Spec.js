import assert from "node:assert";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudHSMV2.html

import { CloudHSMV2Cluster } from "./CloudHSMV2Cluster.js";
import { CloudHSMV2Hsm } from "./CloudHSMV2Hsm.js";

const GROUP = "CloudHSMV2";

const compare = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ cost }),
  all([CloudHSMV2Cluster, CloudHSMV2Hsm]),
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

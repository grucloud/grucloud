import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceQuotas.html

import { ServiceQuotasServiceQuota } from "./ServiceQuotasServiceQuota.js";

const GROUP = "ServiceQuotas";

const compare = compareAws({});

export default pipe(
  () => [ServiceQuotasServiceQuota({ compare })],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

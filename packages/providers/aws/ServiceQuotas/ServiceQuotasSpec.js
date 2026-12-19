import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceQuotas.html

import { ServiceQuotasServiceQuota } from "./ServiceQuotasServiceQuota.js";

const GROUP = "ServiceQuotas";

const compare = compareAws({});

export default pipe([
  () => [ServiceQuotasServiceQuota({ compare })],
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

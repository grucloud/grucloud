import assert from "node:assert";
import rubico from "rubico";
const { pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

import { Account } from "./Account.js";
import { ApiKey } from "./ApiKey.js";
import { APIGatewayAuthorizer } from "./APIGatewayAuthorizer.js";

import { APIGatewayClientCertificate } from "./APIGatewayClientCertificate.js";
import { RestApi } from "./RestApi.js";
import { APIGatewayRestApiPolicy } from "./APIGatewayRestApiPolicy.js";
import { Stage } from "./Stage.js";
import { APIGatewayRequestValidator } from "./APIGatewayRequestValidator.js";
import { UsagePlan } from "./UsagePlan.js";
import { UsagePlanKey } from "./UsagePlanKey.js";

const GROUP = "APIGateway";
const tagsKey = "tags";
const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    Account({}),
    ApiKey({}),
    APIGatewayAuthorizer({}),
    APIGatewayClientCertificate({}),
    RestApi({ compare }),
    APIGatewayRestApiPolicy({}),
    APIGatewayRequestValidator({ compare }),
    Stage({ compare }),
    UsagePlan({ compare }),
    UsagePlanKey({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);

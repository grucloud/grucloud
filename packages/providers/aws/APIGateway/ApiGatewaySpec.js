import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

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
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    Account,
    ApiKey,
    APIGatewayAuthorizer,
    APIGatewayClientCertificate,
    RestApi,
    APIGatewayRestApiPolicy,
    APIGatewayRequestValidator,
    Stage,
    UsagePlan,
    UsagePlanKey,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

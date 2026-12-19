import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

import { ApiGatewayV2Api } from "./Api.js";
import { ApiGatewayV2ApiMapping } from "./ApiMapping.js";
import { ApiGatewayV2Authorizer } from "./Authorizer.js";
import { ApiGatewayV2Deployment } from "./Deployment.js";
import { ApiGatewayV2DomainName } from "./DomainName.js";
import { ApiGatewayV2Integration } from "./Integration.js";
import { ApiGatewayV2IntegrationResponse } from "./ApiGatewayV2IntegrationResponse.js";
import { ApiGatewayV2Route } from "./Route.js";
import { ApiGatewayV2RouteResponse } from "./ApiGatewayV2RouteResponse.js";
import { ApiGatewayV2Stage } from "./Stage.js";
import { ApiGatewayV2VpcLink } from "./ApiGatewayV2VpcLink.js";

const GROUP = "ApiGatewayV2";

const compare = compareAws({});

export default pipe([
  () => [
    ApiGatewayV2Api({ compare }),
    ApiGatewayV2ApiMapping({ compare }),
    ApiGatewayV2Authorizer({ compare }),
    ApiGatewayV2Deployment({ compare }),
    ApiGatewayV2DomainName({ compare }),
    ApiGatewayV2Integration({ compare }),
    ApiGatewayV2IntegrationResponse({ compare }),
    ApiGatewayV2Route({ compare }),
    ApiGatewayV2RouteResponse({ compare }),
    ApiGatewayV2Stage({ compare }),
    ApiGatewayV2VpcLink({ compare }),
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

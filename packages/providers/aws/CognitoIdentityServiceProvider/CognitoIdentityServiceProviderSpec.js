import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { CognitoIdentityServiceProviderGroup } from "./CognitoIdentityServiceProviderGroup.js";

import { CognitoIdentityServiceProviderUserPool } from "./CognitoIdentityServiceProviderUserPool.js";

import { CognitoIdentityServiceProviderResourceServer } from "./CognitoIdentityServiceProviderResourceServer.js";

import { CognitoIdentityServiceProviderRiskConfiguration } from "./CognitoIdentityServiceProviderRiskConfiguration.js";

import { CognitoIdentityServiceProviderUserPoolClient } from "./CognitoIdentityServiceProviderUserPoolClient.js";

import { CognitoIdentityServiceProviderUserPoolDomain } from "./CognitoIdentityServiceProviderUserPoolDomain.js";

import { CognitoIdentityServiceProviderIdentityProvider } from "./CognitoIdentityServiceProviderIdentityProvider.js";

const GROUP = "CognitoIdentityServiceProvider";

const compareCognitoIdentityServiceProvider = compareAws({
  tagsKey: "Tags",
});

export default pipe([
  () => [
    CognitoIdentityServiceProviderGroup(),
    CognitoIdentityServiceProviderIdentityProvider(),
    CognitoIdentityServiceProviderResourceServer({}),
    CognitoIdentityServiceProviderRiskConfiguration({}),
    CognitoIdentityServiceProviderUserPool(),
    CognitoIdentityServiceProviderUserPoolClient(),
    CognitoIdentityServiceProviderUserPoolDomain(),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compareCognitoIdentityServiceProvider({}),
      }),
    ])
  ),
]);

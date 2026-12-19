import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "Cognito";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { CognitoIdentityIdentityPool } from "./CognitoIdentityIdentityPool.js";

import { CognitoIdentityIdentityPoolProviderPrincipalTag } from "./CognitoIdentityIdentityPoolProviderPrincipalTag.js";

import { CognitoIdentityIdentityPoolRolesAttachments } from "./CognitoIdentityIdentityPoolRolesAttachments.js";

export default pipe([
  () => [
    CognitoIdentityIdentityPool({}),
    CognitoIdentityIdentityPoolProviderPrincipalTag({}),
    CognitoIdentityIdentityPoolRolesAttachments({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);

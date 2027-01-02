import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "Cognito";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { CognitoIdentityIdentityPool } from "./CognitoIdentityIdentityPool.js";

import { CognitoIdentityIdentityPoolProviderPrincipalTag } from "./CognitoIdentityIdentityPoolProviderPrincipalTag.js";

import { CognitoIdentityIdentityPoolRolesAttachments } from "./CognitoIdentityIdentityPoolRolesAttachments.js";

export default pipe(
  () => [
    CognitoIdentityIdentityPool({}),
    CognitoIdentityIdentityPoolProviderPrincipalTag({}),
    CognitoIdentityIdentityPoolRolesAttachments({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
        tagsKey,
      })
    )
  )
);

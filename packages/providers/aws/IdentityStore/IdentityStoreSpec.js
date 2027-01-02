import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

const GROUP = "IdentityStore";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { IdentityStoreGroupMembership } from "./IdentityStoreGroupMembership.js";
import { IdentityStoreGroup } from "./IdentityStoreGroup.js";
import { IdentityStoreUser } from "./IdentityStoreUser.js";

export default pipe(
  () => [
    IdentityStoreGroupMembership({}),
    IdentityStoreUser({}),
    IdentityStoreGroup({}),
  ],
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
      cost: free,
      tagsKey,
    })
  )
);

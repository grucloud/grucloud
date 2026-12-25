import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";

const GROUP = "IdentityStore";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { createAwsService } from "../AwsService.js";

import { IdentityStoreGroupMembership } from "./IdentityStoreGroupMembership.js";
import { IdentityStoreGroup } from "./IdentityStoreGroup.js";
import { IdentityStoreUser } from "./IdentityStoreUser.js";

export default pipe(
  () => [
    IdentityStoreGroupMembership({}),
    IdentityStoreUser({}),
    IdentityStoreGroup({}),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
      tagsKey,
    })
  )
);

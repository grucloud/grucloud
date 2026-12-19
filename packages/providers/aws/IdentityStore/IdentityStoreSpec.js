import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";

const GROUP = "IdentityStore";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { createAwsService } from "../AwsService.js";

import { IdentityStoreGroupMembership } from "./IdentityStoreGroupMembership.js";
import { IdentityStoreGroup } from "./IdentityStoreGroup.js";
import { IdentityStoreUser } from "./IdentityStoreUser.js";

export default pipe([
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
  ),
]);

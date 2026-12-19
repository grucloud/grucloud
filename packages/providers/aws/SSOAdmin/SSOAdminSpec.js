import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";

const GROUP = "SSOAdmin";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { SSOAdminAccountAssignment } from "./SSOAdminAccountAssignment.js";
import { SSOAdminInstance } from "./SSOAdminInstance.js";
import { SSOAdminInstanceAccessControlAttribute } from "./SSOAdminInstanceAccessControlAttribute.js";
import { SSOAdminPermissionSet } from "./SSOAdminPermissionSet.js";
import { createAwsService } from "../AwsService.js";

export default pipe([
  () => [
    SSOAdminAccountAssignment({}),
    SSOAdminInstance({}),
    SSOAdminInstanceAccessControlAttribute({}),
    SSOAdminPermissionSet({}),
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

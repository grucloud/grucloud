import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";

const GROUP = "SSOAdmin";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { SSOAdminAccountAssignment } from "./SSOAdminAccountAssignment.js";
import { SSOAdminInstance } from "./SSOAdminInstance.js";
import { SSOAdminInstanceAccessControlAttribute } from "./SSOAdminInstanceAccessControlAttribute.js";
import { SSOAdminPermissionSet } from "./SSOAdminPermissionSet.js";
import { createAwsService } from "../AwsService.js";

export default pipe(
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
  )
);

import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RolesAnywhere.html
import { RolesAnywhereCrl } from "./RolesAnywhereCrl.js";
import { RolesAnywhereProfile } from "./RolesAnywhereProfile.js";
import { RolesAnywhereTrustAnchor } from "./RolesAnywhereTrustAnchor.js";

const GROUP = "RolesAnywhere";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    //
    RolesAnywhereCrl({}),
    RolesAnywhereProfile({}),
    RolesAnywhereTrustAnchor({}),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      tagsKey,
      compare: compare({}),
    })
  )
);

import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { RAMPermission } from "./RAMPermission.js";
import { RAMPrincipalAssociation } from "./RAMPrincipalAssociation.js";
import { RAMResourceAssociation } from "./RAMResourceAssociation.js";
import { RAMResourceShare } from "./RAMResourceShare.js";

const GROUP = "RAM";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    RAMPermission({}),
    RAMPrincipalAssociation({}),
    RAMResourceAssociation({}),
    RAMResourceShare({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);

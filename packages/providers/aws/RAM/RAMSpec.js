import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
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
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);

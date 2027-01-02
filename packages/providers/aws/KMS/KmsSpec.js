import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createCost } from "../AwsCost.js";
import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { KmsKey } from "./KmsKey.js";
import { KmsReplicaKey } from "./KmsReplicaKey.js";

const GROUP = "KMS";

const cost = createCost(import.meta.dirname);

const tagsKey = "Tags";

const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => ({ compare, cost }),
  all([KmsKey, KmsReplicaKey]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, tagsKey, compare: compare({}) })
    )
  )
);

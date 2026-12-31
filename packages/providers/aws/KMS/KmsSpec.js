import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { KmsKey } from "./KmsKey.js";
import { KmsReplicaKey } from "./KmsReplicaKey.js";

const GROUP = "KMS";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    //
    KmsKey({ compare }),
    KmsReplicaKey({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, tagsKey, compare: compare({}) })
    )
  )
);

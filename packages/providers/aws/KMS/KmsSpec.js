import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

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
      createAwsService,
      defaultsDeep({ group: GROUP, tagsKey, compare: compare({}) })
    )
  )
);

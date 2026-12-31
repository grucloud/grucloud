import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
const GROUP = "MemoryDB";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MemoryDBACL } from "./MemoryDBACL.js";
import { MemoryDBCluster } from "./MemoryDBCluster.js";
import { MemoryDBParameterGroup } from "./MemoryDBParameterGroup.js";
import { MemoryDBSubnetGroup } from "./MemoryDBSubnetGroup.js";
import { MemoryDBUser } from "./MemoryDBUser.js";

export default pipe(
  () => [
    MemoryDBACL({ compare }),
    MemoryDBCluster({ compare }),
    MemoryDBParameterGroup({ compare }),
    MemoryDBSubnetGroup({ compare }),
    MemoryDBUser({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);

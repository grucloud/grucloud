import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
const GROUP = "MemoryDB";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

import { MemoryDBACL } from "./MemoryDBACL.js";
import { MemoryDBCluster } from "./MemoryDBCluster.js";
import { MemoryDBParameterGroup } from "./MemoryDBParameterGroup.js";
import { MemoryDBSubnetGroup } from "./MemoryDBSubnetGroup.js";
import { MemoryDBUser } from "./MemoryDBUser.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    MemoryDBACL,
    MemoryDBCluster,
    MemoryDBParameterGroup,
    MemoryDBSubnetGroup,
    MemoryDBUser,
  ]),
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

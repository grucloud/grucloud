import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";
const GROUP = "MemoryDB";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MemoryDBACL } from "./MemoryDBACL.js";
import { MemoryDBCluster } from "./MemoryDBCluster.js";
import { MemoryDBParameterGroup } from "./MemoryDBParameterGroup.js";
import { MemoryDBSubnetGroup } from "./MemoryDBSubnetGroup.js";
import { MemoryDBUser } from "./MemoryDBUser.js";

export default pipe([
  () => [
    MemoryDBACL({ compare }),
    MemoryDBCluster({ compare }),
    MemoryDBParameterGroup({ compare }),
    MemoryDBSubnetGroup({ compare }),
    MemoryDBUser({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);

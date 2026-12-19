import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compare, tagsKey } from "./ElastiCacheCommon.js";

import { ElastiCacheCacheCluster } from "./ElastiCacheCacheCluster.js";

import { ElastiCacheCacheParameterGroup } from "./ElastiCacheCacheParameterGroup.js";
import { ElastiCacheCacheSubnetGroup } from "./ElastiCacheCacheSubnetGroup.js";

import { ElastiCacheUser } from "./ElastiCacheUser.js";
import { ElastiCacheUserGroup } from "./ElastiCacheUserGroup.js";

import { ElastiCacheGlobalReplicationGroup } from "./ElastiCacheGlobalReplicationGroup.js";

import { ElastiCacheReplicationGroup } from "./ElastiCacheReplicationGroup.js";

const GROUP = "ElastiCache";

export default pipe([
  () => [
    ElastiCacheCacheCluster({}),
    ElastiCacheCacheParameterGroup({}),
    ElastiCacheCacheSubnetGroup({}),
    ElastiCacheGlobalReplicationGroup({}),
    ElastiCacheReplicationGroup({}),
    ElastiCacheUser({}),
    ElastiCacheUserGroup({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);

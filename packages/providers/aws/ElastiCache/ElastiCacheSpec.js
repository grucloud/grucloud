import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compare, tagsKey } from "./ElastiCacheCommon.js";

import { ElastiCacheCacheCluster } from "./ElastiCacheCacheCluster.js";

import { ElastiCacheCacheParameterGroup } from "./ElastiCacheCacheParameterGroup.js";
import { ElastiCacheCacheSubnetGroup } from "./ElastiCacheCacheSubnetGroup.js";

import { ElastiCacheUser } from "./ElastiCacheUser.js";
import { ElastiCacheUserGroup } from "./ElastiCacheUserGroup.js";

import { ElastiCacheGlobalReplicationGroup } from "./ElastiCacheGlobalReplicationGroup.js";

import { ElastiCacheReplicationGroup } from "./ElastiCacheReplicationGroup.js";

const GROUP = "ElastiCache";

export default pipe(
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
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);

import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createCost } from "../AwsCost.js";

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

const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ cost }),
  all([
    ElastiCacheCacheCluster,
    ElastiCacheCacheParameterGroup,
    ElastiCacheCacheSubnetGroup,
    ElastiCacheGlobalReplicationGroup,
    ElastiCacheReplicationGroup,
    ElastiCacheUser,
    ElastiCacheUserGroup,
  ]),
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

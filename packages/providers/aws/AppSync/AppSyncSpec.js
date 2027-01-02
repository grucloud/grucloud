import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws, isOurMinionObject } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { AppSyncFunction } from "./AppSyncFunction.js";

import { AppSyncGraphqlApi } from "./AppSyncGraphqlApi.js";
import { AppSyncDataSource } from "./AppSyncDataSource.js";
import { AppSyncResolver } from "./AppSyncResolver.js";

const GROUP = "AppSync";
const tagsKey = "tags";

const compare = compareAws({ tagsKey });

const isOurMinion = ({ live, config }) =>
  isOurMinionObject({ tags: live.tags, config });

const createResource = pipe(
  withReadOnlyFields(import.meta.dirname),
  createAwsService
);

export default pipe(
  () => [
    createResource(AppSyncDataSource({ compare })),
    createResource(AppSyncFunction({})),
    createResource(AppSyncGraphqlApi({ compare })),
    createResource(AppSyncResolver({ compare })),
  ],
  map(
    defaultsDeep({
      group: GROUP,
      tagsKey,
      isOurMinion,
      compare: compare({}),
      cost: free,
    })
  )
);

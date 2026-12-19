import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";
import { compareAws, isOurMinionObject } from "../AwsCommon.js";

import { AppSyncFunction } from "./AppSyncFunction.js";

import { AppSyncGraphqlApi } from "./AppSyncGraphqlApi.js";
import { AppSyncDataSource } from "./AppSyncDataSource.js";
import { AppSyncResolver } from "./AppSyncResolver.js";

const GROUP = "AppSync";
const tagsKey = "tags";

const compare = compareAws({ tagsKey });

const isOurMinion = ({ live, config }) =>
  isOurMinionObject({ tags: live.tags, config });

export default pipe([
  () => [
    createAwsService(AppSyncDataSource({ compare })),
    createAwsService(AppSyncFunction({})),
    createAwsService(AppSyncGraphqlApi({ compare })),
    createAwsService(AppSyncResolver({ compare })),
  ],
  map(
    defaultsDeep({ group: GROUP, tagsKey, isOurMinion, compare: compare({}) })
  ),
]);

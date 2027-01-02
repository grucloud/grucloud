import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  get,
  map,
  pick,
  pipe,
  tap,
  when,
  split,
} from "riocuru";

import { buildTags } from "../AwsCommon.js";
import { Tagger } from "./RDSCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe(
  tap(({ DBProxyName, TargetGroupName }) => {
    assert(DBProxyName);
    assert(TargetGroupName);
  }),
  pick(["DBProxyName", "TargetGroupName"])
);

const buildArn = () =>
  pipe(
    get("TargetGroupArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const decorate = ({ endpoint }) =>
  pipe(
    assign({
      Tags: pipe(
        ({ TargetGroupArn }) => ({
          ResourceName: TargetGroupArn,
        }),
        endpoint().listTagsForResource,
        get("TagList")
      ),
    })
  );

const managedByOther = () => pipe(get("IsDefault"));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html
export const RDSDBProxyTargetGroup = ({ cost }) => ({
  type: "DBProxyTargetGroup",
  cost: cost.free,
  package: "rds",
  client: "RDS",
  ignoreErrorCodes: ["DBProxyNotFoundFault", "DBProxyTargetGroupNotFoundFault"],
  managedByOther,
  isDefault: managedByOther,
  cannotBeDeleted: managedByOther,
  inferName:
    ({ dependenciesSpec: { dbProxy } }) =>
    ({ TargetGroupName }) =>
      pipe(
        tap((params) => {
          assert(dbProxy);
          assert(TargetGroupName);
        }),
        () => `${dbProxy}::${TargetGroupName}`
      ),
  findName: () =>
    pipe(
      ({ DBProxyName, TargetGroupName }) => `${DBProxyName}::${TargetGroupName}`
    ),
  findId: () => get("TargetGroupArn"),
  dependencies: {
    dbProxy: {
      type: "DBProxy",
      group: "RDS",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("DBProxyName"),
          lives.getByName({
            type: "DBProxy",
            group: "RDS",
            providerName: config.providerName,
          }),
          get("id")
        ),
    },
    dbClusters: {
      type: "DBCluster",
      group: "RDS",
      list: true,
      dependencyIds: ({ lives, config }) => get("DBClusterIdentifiers"),
    },
    dbInstances: {
      type: "DBInstance",
      group: "RDS",
      list: true,
      dependencyIds: ({ lives, config }) => get("DBInstanceIdentifiers"),
    },
  },
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "DBProxy", group: "RDS" },
        pickKey: pipe(pick(["DBProxyName"])),
        method: "describeDBProxyTargetGroups",
        getParam: "TargetGroups",
        decorate,
        config,
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#describeDBProxyTargetGroups-property
  getById: {
    method: "describeDBProxyTargetGroups",
    pickId,
    getField: "TargetGroups",
    decorate,
  },
  create: {
    method: "registerDBProxyTargets",
    pickCreated:
      ({ payload }) =>
      () =>
        payload,
  },
  update: { method: "modifyDBProxyTargetGroup" },
  destroy: { method: "deregisterDBProxyTargets", pickId },
  getByName: ({ getById }) =>
    pipe(
      get("name"),
      split("::"),
      ([DBProxyName, TargetGroupName]) => ({ DBProxyName, TargetGroupName }),
      getById({})
    ),
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { dbProxy, dbClusters, dbInstances },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        DBProxyName: getField(dbProxy, "DBProxyName"),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => dbClusters,
        defaultsDeep({
          DBClusterIdentifiers: pipe(
            () => dbClusters,
            map((cluster) => getField(cluster, "DBClusterIdentifier"))
          )(),
        })
      ),
      when(
        () => dbInstances,
        defaultsDeep({
          DBInstanceIdentifiers: pipe(
            () => dbInstances,
            map((instance) => getField(instance, "DBInstanceIdentifier"))
          )(),
        })
      )
    )(),
});

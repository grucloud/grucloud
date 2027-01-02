import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  evolve,
  get,
  map,
  pick,
  pipe,
  pluck,
  tap,
  tryCatch,
  when,
} from "riocuru";

import { buildTags } from "../AwsCommon.js";
import { replaceWithName } from "@grucloud/core/Common.js";

import { Tagger } from "./RDSCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
const pickId = pick(["DBProxyName"]);

const buildArn = () =>
  pipe(
    get("DBProxyArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const decorate = ({ endpoint }) =>
  pipe(
    assign({
      // 1. create proxy
      // 2. listTagsForResource may return DBProxyNotFoundFault
      Tags: tryCatch(
        pipe(
          ({ DBProxyArn }) => ({
            ResourceName: DBProxyArn,
          }),
          endpoint().listTagsForResource,
          get("TagList")
        ),
        () => undefined
      ),
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html
// AWS bills the vCPUs of the databases, which are not in the proxy: this is the minimum charge.
// https://aws.amazon.com/rds/proxy/pricing
const MINIMUM_VCPUS = 2;

const costItems = () => [
  {
    name: "proxy",
    hour: ["ProxyVcpu"],
    quantity: MINIMUM_VCPUS,
    minimumSeconds: 600,
  },
];

export const RDSDBProxy = ({ cost }) => ({
  type: "DBProxy",
  cost: cost.costOf(costItems),
  package: "rds",
  client: "RDS",
  ignoreErrorCodes: ["DBProxyNotFoundFault"],
  inferName: () => get("DBProxyName"),
  findName: () => get("DBProxyName"),
  findId: () => get("DBProxyArn"),
  omitProperties: ["VpcSubnetIds", "VpcSecurityGroupIds", "RoleArn"],
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      when(
        get("Auth"),
        evolve({
          Auth: map(
            when(
              get("SecretArn"),
              evolve({
                SecretArn: replaceWithName({
                  groupType: "SecretsManager::Secret",
                  pathLive: "id",
                  path: "id",
                  providerConfig,
                  lives,
                }),
              })
            )
          ),
        })
      )
    ),
  dependencies: {
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) => get("VpcSubnetIds"),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) => get("VpcSecurityGroupIds"),
    },
    secrets: {
      type: "Secret",
      group: "SecretsManager",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("Auth"), pluck("SecretArn")),
    },
    role: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => get("RoleArn"),
    },
  },
  getById: {
    method: "describeDBProxies",
    pickId,
    getField: "DBProxies",
    decorate,
  },
  getList: {
    method: "describeDBProxies",
    getParam: "DBProxies",
    decorate,
  },
  create: {
    method: "createDBProxy",
    pickCreated:
      ({ payload }) =>
      () =>
        payload,
  },
  update: { method: "modifyDBProxy" },
  destroy: { method: "deleteDBProxy", pickId },
  getByName: ({ getById }) =>
    pipe(({ name }) => ({ DBProxyName: name }), getById({})),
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
    dependencies: { subnets, securityGroups, role },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        DBProxyName: name,
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
        VpcSubnetIds: pipe(
          () => subnets,
          map((subnet) => getField(subnet, "SubnetId"))
        )(),
        RoleArn: getField(role, "Arn"),
      }),
      when(
        () => securityGroups,
        defaultsDeep({
          VpcSecurityGroupIds: pipe(
            () => securityGroups,
            map((securityGroup) => getField(securityGroup, "GroupId"))
          )(),
        })
      )
    )(),
});

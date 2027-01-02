import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  eq,
  filter,
  get,
  lt,
  map,
  omit,
  pick,
  pipe,
  pluck,
  startsWith,
  switchCase,
  tap,
  when,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, listTagsForResource } from "./DMSCommon.js";

const buildArn = () =>
  pipe(
    get("ReplicationInstanceArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ ReplicationInstanceArn }) => {
    assert(ReplicationInstanceArn);
  }),
  pick(["ReplicationInstanceArn"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assign({
      Arn: pipe(
        ({ ReplicationInstanceIdentifier }) =>
          `arn:${config.partition}:dms:${
            config.region
          }:${config.accountId()}:rep:${ReplicationInstanceIdentifier}`
      ),
      ReplicationSubnetGroupIdentifier: pipe(
        get("ReplicationSubnetGroup.ReplicationSubnetGroupIdentifier")
      ),
      VpcSecurityGroupIds: pipe(
        get("VpcSecurityGroups"),
        pluck("VpcSecurityGroupId")
      ),
    }),
    omit(["VpcSecurityGroups", "ReplicationSubnetGroup"]),
    listTagsForResource({ endpoint, buildArn: buildArn() })
  );

const deploymentOf = switchCase(get("MultiAZ"), "multi", "single");

const instanceItem = ({ ReplicationInstanceClass, ...others }) => ({
  name: "instance",
  hour: ["Instance", deploymentOf(others), ReplicationInstanceClass],
});

// The price of an instance includes 50 GB of storage for the burstable ones, 100 GB for the others.
// https://aws.amazon.com/dms/pricing
const includedStorage = switchCase(
  pipe(get("ReplicationInstanceClass", ""), startsWith("dms.t")),
  50,
  100
);

const storageItem = ({ AllocatedStorage = 0, ...others }) => ({
  name: "storage",
  month: ["Storage", deploymentOf(others)],
  quantity: AllocatedStorage - includedStorage(others),
});

const costItems = pipe(
  all([instanceItem, storageItem]),
  filter(pipe(get("quantity", 1), lt(0)))
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html
export const DMSReplicationInstance = ({ compare, cost }) => ({
  type: "ReplicationInstance",
  cost: cost.costOf(costItems),
  package: "database-migration-service",
  client: "DatabaseMigrationService",
  propertiesDefault: {},
  omitProperties: [
    "Arn",
    "KmsKeyId",
    "ReplicationSubnetGroupIdentifier",
    "DnsNameServers",
    "VpcSecurityGroupIds",
    "PendingModifiedValues",
    "ReplicationSubnetGroup",
  ],
  inferName: () =>
    pipe(
      get("ReplicationInstanceIdentifier"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("ReplicationInstanceIdentifier"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("ReplicationInstanceArn"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => pipe(get("KmsKeyId")),
    },
    subnetGroup: {
      type: "ReplicationSubnetGroup",
      group: "DMS",
      dependencyId: ({ lives, config }) =>
        pipe(get("ReplicationSubnetGroupIdentifier")),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) => get("VpcSecurityGroupIds"),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundFault"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html#describeReplicationInstances-property
  getById: {
    method: "describeReplicationInstances",
    getField: "ReplicationInstances",
    pickId: pipe(
      tap(({ ReplicationInstanceArn }) => {
        assert(ReplicationInstanceArn);
      }),
      ({ ReplicationInstanceArn }) => ({
        Filters: [
          {
            Name: "replication-instance-arn",
            Values: [ReplicationInstanceArn],
          },
        ],
      })
    ),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html#describeReplicationInstances-property
  getList: {
    method: "describeReplicationInstances",
    getParam: "ReplicationInstances",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html#createReplicationInstance-property
  create: {
    method: "createReplicationInstance",
    pickCreated: ({ payload }) => pipe(get("ReplicationInstance")),
    isInstanceUp: pipe(eq(get("ReplicationInstanceStatus"), "available")),
    isInstanceError: pipe(eq(get("ReplicationInstanceStatus"), "failed")),
    configIsUp: { retryCount: 40 * 12, retryDelay: 5e3 },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html#modifyReplicationInstance-property
  update: {
    method: "modifyReplicationInstance",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html#deleteReplicationInstance-property
  destroy: {
    method: "deleteReplicationInstance",
    pickId,
    shouldRetryOnExceptionMessages: ["is already being deleted"],
  },
  getByName: getByNameCore,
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
    dependencies: { kmsKey, securityGroups, subnetGroup },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => kmsKey,
        defaultsDeep({
          KmsKeyId: getField(kmsKey, "Arn"),
        })
      ),
      when(
        () => subnetGroup,
        defaultsDeep({
          ReplicationSubnetGroupIdentifier: getField(
            subnetGroup,
            "ReplicationSubnetGroupIdentifier"
          ),
        })
      ),
      when(
        () => securityGroups,
        defaultsDeep({
          VpcSecurityGroupIds: pipe(
            () => securityGroups,
            map((sg) => getField(sg, "GroupId"))
          )(),
        })
      )
    )(),
});

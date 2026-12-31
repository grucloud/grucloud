import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  filterOut,
  get,
  isEmpty,
  isIn,
  join,
  keys,
  map,
  not,
  pick,
  pipe,
  tap,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags, replaceAccountAndRegion } from "../AwsCommon.js";

import { Tagger, decorateCluster } from "./CloudHSMV2Common.js";

const buildArn = () =>
  pipe(
    get("ClusterId"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ ClusterId }) => {
    assert(ClusterId);
  }),
  pick(["ClusterId"])
);

const tagsToPayload = ({ Tags, ...other }) => ({
  ...other,
  TagList: Tags,
});

const BUSY_STATES = ["MODIFY_IN_PROGRESS", "UPDATE_IN_PROGRESS"];

const MODIFIABLE = ["HsmType", "BackupRetentionPolicy"];

const changedFields = pipe(
  get("liveDiff"),
  ({ added, updated }) => ({ ...added, ...updated }),
  keys
);

const checkModifiable = pipe(
  filterOut(isIn(MODIFIABLE)),
  join(", "),
  tap((fields) => {
    assert(
      isEmpty(fields),
      `AWS cannot change ${fields} on an existing CloudHSM cluster`
    );
  })
);

// Only the fields which change, each one with its whole value
const toModifyParams = ({ payload, diff, live }) =>
  pipe(
    diff,
    changedFields,
    tap(checkModifiable),
    (fields) => pipe(payload, pick(fields)),
    defaultsDeep(pickId(live))
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudHSMV2.html
export const CloudHSMV2Cluster = () => ({
  type: "Cluster",
  package: "cloudhsm-v2",
  client: "CloudHSMV2",
  propertiesDefault: {
    BackupPolicy: "DEFAULT",
    HsmType: "hsm2m.medium",
    Mode: "FIPS",
    NetworkType: "IPV4",
  },
  omitProperties: [
    "ClusterId",
    "CreateTimestamp",
    "SecurityGroup",
    "State",
    "VpcId",
    "SubnetIds",
    "Certificates",
    "ClusterName",
    "Hsms",
  ],
  inferName: ({ dependenciesSpec: { vpc } }) => pipe(() => `cluster::${vpc}`),
  findName: () =>
    pipe(
      get("ClusterName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findId: () =>
    pipe(
      get("ClusterId"),
      tap((id) => {
        assert(id);
      })
    ),
  dependencies: {
    vpc: {
      type: "Vpc",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) => get("VpcId"),
    },
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      parent: true,
      dependencyIds: ({ lives, config }) => get("SubnetIds"),
    },
  },
  ignoreErrorCodes: ["CloudHsmResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudHSMV2.html#getCluster-property
  getById: {
    method: "describeClusters",
    getField: "Clusters",
    pickId: pipe(({ ClusterId }) => ({
      Filters: { clusterIds: [ClusterId] },
    })),
    decorate: decorateCluster,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudHSMV2.html#listClusters-property
  getList: {
    method: "describeClusters",
    getParam: "Clusters",
    decorate: decorateCluster,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudHSMV2.html#createCluster-property
  create: {
    filterPayload: pipe(tagsToPayload),
    method: "createCluster",
    pickCreated: ({ payload }) => pipe(get("Cluster")),
    isInstanceUp: pipe(eq(get("State"), "UNINITIALIZED")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudHSMV2.html#modifyCluster-property
  update: {
    method: "modifyCluster",
    filterParams: toModifyParams,
    isInstanceUp: pipe(get("State"), not(isIn(BUSY_STATES))),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudHSMV2.html#deleteCluster-property
  destroy: {
    method: "deleteCluster",
    pickId,
    isInstanceDown: pipe(eq(get("State"), "DELETED")),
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
    dependencies: { subnets },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => subnets,
        defaultsDeep({
          SubnetIds: pipe(
            () => subnets,
            map((subnet) => getField(subnet, "SubnetId"))
          )(),
        })
      )
    )(),
});

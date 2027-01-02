import assert from "node:assert";
import { defaultsDeep, eq, get, omit, pick, pipe, tap } from "riocuru";
import { buildTagsObject, getByNameCore } from "@grucloud/core/Common.js";

import { Tagger, assignTags } from "./Route53RecoveryControlConfigCommon.js";

const buildArn = () =>
  pipe(
    get("ClusterArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const findId = () => pipe(get("ClusterArn"));

const pickId = pipe(
  pick(["ClusterArn"]),
  tap(({ ClusterArn }) => {
    assert(ClusterArn);
  })
);

const decorate = ({ endpoint }) =>
  pipe(assignTags({ endpoint, findId: findId() }), ({ Name, ...other }) => ({
    ClusterName: Name,
    ...other,
  }));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryControlConfig.html
export const Route53RecoveryControlConfigCluster = ({ cost }) => ({
  type: "Cluster",
  // https://aws.amazon.com/application-recovery-controller/pricing
  cost: cost.costOf(() => [{ name: "Cluster", hour: ["Cluster"] }]),
  package: "route53-recovery-control-config",
  client: "Route53RecoveryControlConfig",
  region: "us-west-2",
  inferName: () => pipe(get("ClusterName")),
  findName: () => pipe(get("ClusterName")),
  findId,
  propertiesDefault: { NetworkType: "IPV4" },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryControlConfig.html#describeCluster-property
  getById: {
    method: "describeCluster",
    pickId,
    getField: "Cluster",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryControlConfig.html#listClusters-property
  getList: {
    method: "listClusters",
    getParam: "Clusters",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryControlConfig.html#createCluster-property
  create: {
    method: "createCluster",
    pickCreated: ({ payload }) => pipe(get("Cluster"), pickId),
    isInstanceUp: eq(get("Status"), "DEPLOYED"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryControlConfig.html#updateCluster-property
  update: {
    method: "updateCluster",
    filterParams: ({ payload, live }) => pipe(() => payload, omit(["Tags"]))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53RecoveryControlConfig.html#deleteCluster-property
  destroy: { method: "deleteCluster", pickId },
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
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      })
    )(),
});

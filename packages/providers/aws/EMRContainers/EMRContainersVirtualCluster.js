import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, eq, pick, switchCase } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, find, identity } = rubicoX;

import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore } from "@grucloud/core/Common.js";

import { Tagger } from "./EMRContainersCommon.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

const pickId = pipe([
  pick(["id"]),
  tap(({ id }) => {
    assert(id);
  }),
]);

const buildArn = () =>
  pipe([
    get("arn"),
    tap((id) => {
      assert(id);
    }),
  ]);

export const EMRContainersVirtualCluster = ({}) => ({
  type: "VirtualCluster",
  package: "emr-containers",
  client: "EMRContainers",
  inferName: () =>
    pipe([
      get("name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findName: () =>
    pipe([
      get("name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () => pipe([get("id")]),
  ignoreErrorCodes: ["ResourceNotFoundException", "ValidationException"],
  omitProperties: ["arn", "id", "createdAt", "state", "containerProvider.id"],
  propertiesDefault: {},
  dependencies: {
    eksCluster: {
      type: "Cluster",
      group: "EKS",
      dependencyId: ({ lives, config }) =>
        pipe([
          get("containerProvider.id"),
          (id) =>
            pipe([
              lives.getByType({
                type: "Cluster",
                group: "EKS",
                providerName: config.providerName,
              }),
              find(eq(get("live.id"), id)),
              get("id"),
            ])(),
        ]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRContainers.html#describeVirtualCluster-property
  getById: {
    method: "describeVirtualCluster",
    getField: "virtualCluster",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRContainers.html#listVirtualClusters-property
  getList: {
    method: "listVirtualClusters",
    getParam: "virtualClusters",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRContainers.html#createVirtualCluster-property
  create: {
    method: "createVirtualCluster",
    pickCreated: ({ payload }) => pipe([identity]),
    isInstanceUp: pipe([eq(get("state"), "RUNNING")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRContainers.html#updateVirtualCluster-property
  update: {
    method: "updateVirtualCluster",
    filterParams: ({ payload, live }) =>
      pipe([() => payload, defaultsDeep({ id: live.id })])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRContainers.html#deleteVirtualCluster-property
  destroy: {
    method: "deleteVirtualCluster",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: { eksCluster },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({
          name,
          config,
          namespace,
          userTags: tags,
        }),
      }),
      switchCase([
        () => eksCluster,
        defaultsDeep({
          containerProvider: {
            id: getField(eksCluster, "id"),
          },
        }),
        () => {
          assert(false, "missing eks cluster");
        },
      ]),
    ])(),
});

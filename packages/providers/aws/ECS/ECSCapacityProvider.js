import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  get,
  isIn,
  omit,
  pick,
  pipe,
  tap,
  when,
} from "riocuru";
import { differenceObject } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import {
  Tagger,
  buildTagsEcs,
  destroyAutoScalingGroupById,
} from "./ECSCommon.js";

const buildArn = () =>
  pipe(
    get("capacityProviderArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const findId = () =>
  pipe(
    get("name"),
    tap((id) => {
      assert(id);
    })
  );

const findName = () =>
  pipe(
    get("name"),
    tap((name) => {
      assert(name);
    })
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

const cannotBeDeleted = () =>
  pipe(get("name"), isIn(["FARGATE", "FARGATE_SPOT"]));

const deleteAutoScalingGroup = ({ lives, config }) =>
  tap(
    pipe(
      tap((params) => {
        assert(lives);
        assert(config);
      }),
      get("autoScalingGroupProvider.autoScalingGroupArn"),
      destroyAutoScalingGroupById({ lives, config })
    )
  );

export const ECSCapacityProvider = ({ compare }) => ({
  type: "CapacityProvider",
  package: "ecs",
  client: "ECS",
  inferName: findName,
  findName,
  findId,
  ignoreErrorCodes: ["ClusterNotFoundException", "InvalidParameterException"],
  omitProperties: [
    "capacityProviderArn",
    "status",
    "updateStatus",
    "autoScalingGroupProvider.autoScalingGroupArn",
  ],
  cannotBeDeleted,
  managedByOther: cannotBeDeleted,
  compare: compare({}),
  filterLive: () =>
    pipe(
      pick(["name", "autoScalingGroupProvider"]),
      omit(["autoScalingGroupProvider.autoScalingGroupArn"]),
      // What AWS sets when the user does not
      differenceObject({
        autoScalingGroupProvider: { managedDraining: "ENABLED" },
      })
    ),
  dependencies: {
    autoScalingGroup: {
      type: "AutoScalingGroup",
      group: "AutoScaling",
      dependencyId: ({ lives, config }) =>
        get("autoScalingGroupProvider.autoScalingGroupArn"),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#describeCapacityProviders-property
  getById: {
    pickId: ({ name }) => ({ capacityProviders: [name], include: ["TAGS"] }),
    method: "describeCapacityProviders",
    getField: "capacityProviders",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#describeCapacityProviders-property
  getList: {
    enhanceParams: () => () => ({ include: ["TAGS"] }),
    method: "describeCapacityProviders",
    getParam: "capacityProviders",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#createCapacityProvider-property
  create: {
    method: "createCapacityProvider",
    pickCreated:
      ({ name }) =>
      () => ({ name }),
    isInstanceUp: eq(get("status"), "ACTIVE"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#updateCapacityProvider-property
  update: {
    pickId: pick(["name", "autoScalingGroupProvider"]),
    filterParams: ({ payload, diff }) =>
      pipe(
        () => payload,
        omit(["autoScalingGroupProvider.autoScalingGroupArn", "tags"])
      )(),
    method: "updateCapacityProvider",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#deleteCapacityProvider-property
  destroy: {
    pickId: ({ name }) => ({ capacityProvider: name }),
    preDestroy: deleteAutoScalingGroup,
    method: "deleteCapacityProvider",
    isInstanceDown: eq(get("updateStatus"), "DELETE_COMPLETE"),
    isInstanceError: eq(get("updateStatus"), "DELETE_FAILED"),
    getErrorMessage: get("updateStatusReason", "error"),
    ignoreErrorMessages: [
      "The specified capacity provider does not exist. Specify a valid name or ARN and try again.",
      "Failed to get info for provided CapacityProvider",
    ],
  },
  getByName: ({ getById }) => pipe(pick(["name"]), getById({})),
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: { autoScalingGroup },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        name,
        tags: buildTagsEcs({
          name,
          config,
          namespace,
          tags,
        }),
      }),
      when(
        () => autoScalingGroup,
        defaultsDeep({
          autoScalingGroupProvider: {
            autoScalingGroupArn: getField(
              autoScalingGroup,
              "AutoScalingGroupARN"
            ),
          },
        })
      )
    )(),
});

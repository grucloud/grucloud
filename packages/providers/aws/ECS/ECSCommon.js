import assert from "node:assert";
import {
  callProp,
  first,
  get,
  identity,
  isEmpty,
  last,
  pipe,
  pluck,
  tap,
  unless,
} from "riocuru";
import { buildTags } from "../AwsCommon.js";

import { createEndpoint } from "../AwsCommon.js";

import { createTagger } from "../AwsTagger.js";
import { createAwsResource } from "../AwsClient.js";
import { AutoScalingAutoScalingGroup } from "../AutoScaling/AutoScalingAutoScalingGroup.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const createECS = () =>
  createEndpoint({ packageName: "ecs", entryPoint: "ECS" });

export const buildTagsEcs = ({ name, config, namespace, tags }) =>
  buildTags({
    name,
    config,
    namespace,
    UserTags: tags,
    key: "key",
    value: "value",
  });

export const dependencyTargetGroups = {
  type: "TargetGroup",
  group: "ElasticLoadBalancingV2",
  list: true,
  dependencyIds: ({ lives, config }) =>
    pipe(get("loadBalancers"), pluck("targetGroupArn")),
};

export const destroyAutoScalingGroupById = ({ lives, config }) =>
  pipe(
    identity,
    lives.getById({
      providerName: config.providerName,
      type: "AutoScalingGroup",
      group: "AutoScaling",
    }),
    get("name"),
    unless(
      isEmpty,
      pipe(
        (AutoScalingGroupName) => ({ live: { AutoScalingGroupName } }),
        createAwsResource({
          model: AutoScalingAutoScalingGroup({ config }),
          spec: { type: "AutoScalingGroup", group: "AutoScaling" },
          config,
        }).destroy
      )
    )
  );

export const dependencyTaskDefinition = {
  type: "TaskDefinition",
  group: "ECS",
  dependencyId: ({ lives, config }) =>
    pipe(
      get("taskDefinition"),
      unless(
        isEmpty,
        pipe(
          callProp("split", "/"),
          last,
          callProp("split", ":"),
          first,
          tap((name) => {
            assert(name);
          }),
          lives.getByName({
            type: "TaskDefinition",
            group: "ECS",
            providerName: config.config,
          }),
          get("id")
        )
      )
    ),
};

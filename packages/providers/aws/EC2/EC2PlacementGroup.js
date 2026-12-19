import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags } from "../AwsCommon.js";
import { tagResource, untagResource } from "./EC2Common.js";

const findId = () =>
  pipe([
    get("GroupId"),
    tap((GroupId) => {
      assert(GroupId);
    }),
  ]);

const pickId = pipe([
  tap(({ GroupName }) => {
    assert(GroupName);
  }),
  pick(["GroupName"]),
]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkPlacementGroup.html
export const EC2PlacementGroup = ({ compare }) => ({
  type: "PlacementGroup",
  package: "ec2",
  client: "EC2",
  inferName: () => pipe([get("GroupName")]),
  findName: () => get("GroupName"),
  findId,
  omitProperties: ["State", "GroupId", "GroupArn", "PartitionCount"],
  ignoreErrorCodes: ["InvalidPlacementGroup.Unknown"],
  dependencies: {},

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describePlacementGroups-property
  getById: {
    pickId: pipe([
      tap(({ GroupName }) => {
        assert(GroupName);
      }),
      ({ GroupName }) => ({ GroupNames: [GroupName] }),
    ]),
    method: "describePlacementGroups",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describePlacementGroups-property
  getList: {
    method: "describePlacementGroups",
    getParam: "PlacementGroups",
    decorate: ({ endpoint, getById }) => pipe([assign({})]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createPlacementGroup-property
  create: {
    method: "createPlacementGroup",
    pickCreated: ({ payload }) => pipe([get("PlacementGroup")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deletePlacementGroup-property
  destroy: {
    method: "deletePlacementGroup",
    pickId,
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource: tagResource, untagResource: untagResource }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        TagSpecifications: [
          {
            ResourceType: "placement-group",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      }),
    ])(),
});

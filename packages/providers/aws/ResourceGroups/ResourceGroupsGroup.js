import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, set, assign, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger, assignTags } from "./ResourceGroupsCommon.js";

const buildArn = () =>
  pipe([
    get("GroupArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ GroupArn }) => {
    assert(GroupArn);
  }),
  ({ GroupArn }) => ({ Group: GroupArn }),
]);

const filterPayload = pipe([
  when(
    get("ResourceQuery.Query"),
    set(
      "ResourceQuery.Query",
      pipe([get("ResourceQuery.Query"), JSON.stringify])
    )
  ),
  tap((arn) => {
    assert(arn);
  }),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn, endpoint }),
    (data) =>
      tryCatch(
        pipe([
          () => data,
          pickId,
          endpoint().getGroupConfiguration,
          get("GroupConfiguration"),
          (GroupConfiguration) => ({ ...data, GroupConfiguration }),
        ]),
        (error) => data
      )(),
    assign({
      ResourceQuery: pipe([
        pickId,
        endpoint().getGroupQuery,
        get("GroupQuery.ResourceQuery"),
        assign({ Query: pipe([get("Query"), JSON.parse]) }),
      ]),
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ResourceGroups.html
export const ResourceGroupsGroup = () => ({
  type: "Group",
  package: "resource-groups",
  client: "ResourceGroups",
  propertiesDefault: {},
  omitProperties: ["GroupArn", "OwnerId"],
  inferName: () =>
    pipe([
      get("Name"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("Name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("GroupArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["NotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ResourceGroups.html#getGroup-property
  getById: {
    method: "getGroup",
    getField: "Group",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ResourceGroups.html#listGroups-property
  getList: {
    method: "listGroups",
    getParam: "GroupIdentifiers",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ResourceGroups.html#createGroup-property
  create: {
    filterPayload,
    method: "createGroup",
    pickCreated: ({ payload }) => pipe([get("Group")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ResourceGroups.html#updateGroup-property
  update: {
    method: "updateGroup",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ResourceGroups.html#deleteGroup-property
  destroy: {
    method: "deleteGroup",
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
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      }),
    ])(),
});

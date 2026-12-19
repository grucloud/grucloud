import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe([
  tap(({ IdentityStoreId, GroupId }) => {
    assert(IdentityStoreId);
    assert(GroupId);
  }),
  pick(["IdentityStoreId", "GroupId"]),
]);

const decorate = ({ endpoint, live }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
      assert(live);
    }),
    defaultsDeep({ InstanceArn: live.InstanceArn }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IdentityStore.html
export const IdentityStoreGroup = ({}) => ({
  type: "Group",
  propertiesDefault: {},
  omitProperties: ["GroupId", "IdentityStoreId", "InstanceArn"],
  inferName: () =>
    pipe([
      get("DisplayName"),
      tap((GroupName) => {
        assert(GroupName);
      }),
    ]),
  findName: () =>
    pipe([
      get("DisplayName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("GroupId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  dependencies: {
    identityStore: {
      type: "Instance",
      group: "SSOAdmin",
      parent: true,
      //excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) =>
        pipe([
          get("InstanceArn"),
          tap((InstanceArn) => {
            assert(InstanceArn);
          }),
        ]),
    },
  },
  package: "identitystore",
  client: "Identitystore",
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IdentityStore.html#describeGroup-property
  getById: {
    method: "describeGroup",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IdentityStore.html#listGroups-property
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IdentityStore.html#createGroup-property
  create: {
    method: "createGroup",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IdentityStore.html#updateGroup-property
  update: {
    method: "updateGroup",
    filterParams: ({ payload, diff, live }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IdentityStore.html#deleteGroup-property
  destroy: {
    method: "deleteGroup",
    pickId,
  },
  getByName: getByNameCore,
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "Instance", group: "SSOAdmin" },
          pickKey: pipe([
            tap((params) => {
              assert(true);
            }),
            pick(["IdentityStoreId", "InstanceArn"]),
          ]),
          method: "listGroups",
          getParam: "Groups",
          config,
          decorate: ({ parent }) =>
            pipe([
              tap((params) => {
                assert(parent);
              }),
              defaultsDeep({ InstanceArn: parent.InstanceArn }),
            ]),
        }),
    ])(),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { identityStore },
  }) =>
    pipe([
      tap((params) => {
        assert(identityStore);
      }),
      () => otherProps,
      defaultsDeep({
        IdentityStoreId: getField(identityStore, "IdentityStoreId"),
      }),
    ])(),
});

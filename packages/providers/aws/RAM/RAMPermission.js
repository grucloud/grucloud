import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, isIn } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger } from "./RAMCommon.js";

const buildArn = () =>
  pipe([
    get("permissionArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const toPermissionArn = pipe([
  tap((arn) => {
    assert(arn);
  }),
  ({ arn }) => ({ permissionArn: arn }),
]);

const pickId = pipe([
  tap(({ permissionArn }) => {
    assert(permissionArn);
  }),
  pick(["permissionArn"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap(({ policyTemplate }) => {
      assert(policyTemplate);
      assert(endpoint);
    }),
    toPermissionArn,
    assign({ policyTemplate: pipe([get("policyTemplate"), JSON.parse]) }),
  ]);

const filterPayload = pipe([
  tap(({ policyTemplate }) => {
    assert(policyTemplate);
  }),
  assign({
    policyTemplate: pipe([get("policyTemplate"), JSON.stringify]),
  }),
]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RAM.html
export const RAMPermission = () => ({
  type: "Permission",
  package: "ram",
  client: "RAM",
  propertiesDefault: {},
  omitProperties: [
    "permissionArn",
    "status",
    "isResourceTypeDefault",
    "lastUpdatedTime",
    "creationTime",
    "defaultVersion",
    "version",
  ],
  inferName: () =>
    pipe([
      get("name"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("permissionArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["UnknownResourceException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RAM.html#getPermission-property
  getById: {
    method: "getPermission",
    getField: "permission",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RAM.html#listPermissions-property
  getList: {
    enhanceParams: () => () => ({ permissionType: "CUSTOMER_MANAGED" }),
    method: "listPermissions",
    getParam: "permissions",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RAM.html#createPermission-property
  create: {
    filterPayload,
    method: "createPermission",
    pickCreated: ({ payload }) => pipe([get("permission")]),
    isInstanceUp: pipe([get("status"), isIn(["ATTACHABLE"])]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RAM.html#createPermissionVersion-property
  update: {
    method: "createPermissionVersion",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, filterPayload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RAM.html#deletePermission-property
  destroy: {
    method: "deletePermission",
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
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        tags: buildTags({
          name,
          config,
          namespace,
          UserTags: tags,
          key: "key",
          value: "value",
        }),
      }),
    ])(),
});

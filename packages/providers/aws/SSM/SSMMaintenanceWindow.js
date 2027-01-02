import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  first,
  get,
  identity,
  pick,
  pipe,
  tap,
} from "riocuru";

import { Tagger } from "./SSMCommon.js";
import { buildTags } from "../AwsCommon.js";

const buildArn = () => get("WindowId");

const pickId = pipe(
  pick(["WindowId"]),
  tap(({ WindowId }) => {
    assert(WindowId);
  })
);

const decorate = ({ endpoint }) =>
  pipe(
    assign({
      Tags: pipe(
        all({ ResourceId: get("WindowId"), ResourceType: "MaintenanceWindow" }),
        endpoint().listTagsForResource,
        get("TagList")
      ),
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSM.html
export const SSMMaintenanceWindow = ({ cost }) => ({
  type: "MaintenanceWindow",
  cost: cost.free,
  package: "ssm",
  client: "SSM",
  findName: () => get("Name"),
  findId: () =>
    pipe(
      get("WindowId"),
      tap((id) => {
        assert(id);
      })
    ),
  inferName: () => get("Name"),
  propertiesDefault: { Enabled: true },
  ignoreErrorCodes: ["DoesNotExistException"],
  getById: {
    pickId,
    method: "getMaintenanceWindow",
    decorate,
  },
  getList: {
    method: "describeMaintenanceWindows",
    getParam: "WindowIdentities",
    decorate: get("getById"),
  },
  create: {
    method: "createMaintenanceWindow",
    pickCreated: ({ payload }) => identity,
  },
  update: {
    method: "updateMaintenanceWindow",
    extraParam: { Overwrite: true },
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  destroy: { method: "deleteMaintenanceWindow", pickId },
  getByName:
    ({ getById, endpoint }) =>
    ({ name, lives, config }) =>
      pipe(
        () => ({ Filters: [{ Key: "Name", Values: [name] }] }),
        endpoint().describeMaintenanceWindows,
        get("WindowIdentities"),
        first
      )(),
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn(config),
      additionalParams: pipe(() => ({ ResourceType: "MaintenanceWindow" })),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});

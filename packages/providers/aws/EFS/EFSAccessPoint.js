import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, omit } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTags, findNameInTagsOrId } from "../AwsCommon.js";
import { Tagger, dependencyIdFileSystem } from "./EFSCommon.js";

const pickId = pipe([pick(["AccessPointId"])]);
const findId = () => pipe([get("AccessPointArn")]);

const buildArn = () =>
  pipe([
    get("AccessPointId"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EFS.html
export const EFSAccessPoint = ({ compare }) => ({
  type: "AccessPoint",
  package: "efs",
  client: "EFS",
  findName: findNameInTagsOrId({ findId: () => get("AccessPointId") }),
  findId,
  ignoreErrorCodes: ["AccessPointNotFound", "BadRequest"],
  dependencies: {
    fileSystem: {
      type: "FileSystem",
      group: "EFS",
      dependencyId: dependencyIdFileSystem,
    },
  },
  omitProperties: [
    "ClientToken",
    "AccessPointId",
    "AccessPointArn",
    "FileSystemId",
    "OwnerId",
    "LifeCycleState",
    "Name",
  ],
  compare: compare({
    filterAll: () => pipe([omit([])]),
  }),
  getById: {
    method: "describeAccessPoints",
    pickId,
    getParam: "AccessPoints",
  },
  getList: {
    method: "describeAccessPoints",
    getParam: "AccessPoints",
  },
  create: { method: "createAccessPoint" },
  update: {
    method: "updateAccessPoint",
    filterParams: ({ payload }) => pipe([() => payload]),
  },
  destroy: { method: "deleteAccessPoint", pickId },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { fileSystem },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(fileSystem);
      }),
      () => otherProps,
      defaultsDeep({
        FileSystemId: getField(fileSystem, "FileSystemId"),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
    ])(),
});

import assert from "node:assert";
import {
  all,
  append,
  assign,
  defaultsDeep,
  eq,
  find,
  get,
  last,
  map,
  pick,
  pipe,
  prepend,
  tap,
  when,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";

import { Tagger, dependencyIdFileSystem } from "./EFSCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { sortFields, updateByOperations } from "../updateFields.js";

const pickId = pipe(pick(["MountTargetId"]));

const buildArn = () =>
  pipe(
    get("MountTargetId"),
    tap((arn) => {
      assert(arn);
    })
  );

// AWS does not keep the order of the security groups
const sortSecurityGroups = sortFields(["SecurityGroups"]);

const isInstanceUp = eq(get("LifeCycleState"), "available");

// AWS only gives the security groups of a mount target which is available
const assignSecurityGroups = ({ endpoint }) =>
  when(
    isInstanceUp,
    assign({
      SecurityGroups: pipe(
        pickId,
        endpoint().describeMountTargetSecurityGroups,
        get("SecurityGroups")
      ),
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EFS.html
export const EFSMountTarget = ({ compare }) => ({
  type: "MountTarget",
  package: "efs",
  client: "EFS",
  inferName:
    ({ dependenciesSpec: { fileSystem } }) =>
    ({ AvailabilityZoneName }) =>
      pipe(
        tap(() => {
          assert(fileSystem);
          assert(AvailabilityZoneName);
        }),
        () => AvailabilityZoneName,
        last,
        prepend("::"),
        prepend(fileSystem),
        prepend("mount-target::")
      )(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        tap(() => {
          assert(live.FileSystemId);
        }),
        lives.getByType({
          type: "FileSystem",
          group: "EFS",
          providerName: config.providerName,
        }),
        find(eq(get("live.FileSystemId"), live.FileSystemId)),
        get("name", live.FileSystemId),
        prepend("mount-target::"),
        append("::"),
        append(pipe(() => live.AvailabilityZoneName, last)())
      )(),
  findId: () => pipe(get("MountTargetId")),
  getByName: getByNameCore,
  ignoreErrorCodes: ["MountTargetNotFound"],
  dependencies: {
    fileSystem: {
      type: "FileSystem",
      group: "EFS",
      parent: true,
      dependencyId: dependencyIdFileSystem,
    },
    subnet: {
      type: "Subnet",
      group: "EC2",
      dependencyId: ({ lives, config }) => get("SubnetId"),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      pathId: "SecurityGroups",
      list: true,
      dependencyIds: ({ lives, config }) => get("SecurityGroups"),
    },
  },
  omitProperties: [
    "ClientToken",
    "AccessPointId",
    "AccessPointArn",
    "FileSystemId",
    "OwnerId",
    "MountTargetId",
    "AvailabilityZoneId",
    "LifeCycleState",
    "NetworkInterfaceId",
    "SubnetId",
    "VpcId",
    "IpAddress",
  ],
  compare: compare({
    filterAll: () => sortSecurityGroups,
  }),
  filterLive: ({ providerConfig, lives }) =>
    pipe(
      assign({
        AvailabilityZoneName: pipe(
          get("AvailabilityZoneName"),
          replaceAccountAndRegion({ providerConfig, lives })
        ),
      })
    ),
  getById: {
    method: "describeMountTargets",
    getField: "MountTargets",
    pickId,
    decorate: assignSecurityGroups,
  },
  create: {
    method: "createMountTarget",
    isInstanceUp,
  },
  update: updateByOperations({
    name: "EFS mount target",
    isInstanceUp,
    operations: [
      {
        fields: ["SecurityGroups"],
        method: "modifyMountTargetSecurityGroups",
        toParams: all({
          MountTargetId: get("live.MountTargetId"),
          SecurityGroups: get("payload.SecurityGroups"),
        }),
      },
    ],
  }),
  destroy: { method: "deleteMountTarget", pickId },
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "FileSystem", group: "EFS" },
        pickKey: pipe(
          tap(({ FileSystemId }) => {
            assert(FileSystemId);
          }),
          pick(["FileSystemId"])
        ),
        method: "describeMountTargets",
        getParam: "MountTargets",
        decorate: assignSecurityGroups,
        config,
      },
      client.getListWithParent
    ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { fileSystem, subnet, securityGroups },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        FileSystemId: getField(fileSystem, "FileSystemId"),
        SubnetId: getField(subnet, "SubnetId"),
      }),
      when(
        () => securityGroups,
        defaultsDeep({
          SecurityGroups: pipe(
            () => securityGroups,
            map((securityGroup) => getField(securityGroup, "GroupId"))
          )(),
        })
      )
    )(),
});

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, map, omit, flatMap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when, pluck } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";
import { findNameInTagsOrId } from "../AwsCommon.js";

import { Tagger } from "./FSxCommon.js";

// TODO managedByOther OwnerId
const buildArn = () =>
  pipe([
    get("ResourceARN"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ FileSystemId }) => {
    assert(FileSystemId);
  }),
  pick(["FileSystemId"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    when(
      eq(get("OntapConfiguration.DiskIopsConfiguration.Mode"), "AUTOMATIC"),
      omit(["OntapConfiguration.DiskIopsConfiguration.Iops"])
    ),
    when(
      eq(get("OpenZFSConfiguration.DiskIopsConfiguration.Mode"), "AUTOMATIC"),
      omit(["OpenZFSConfiguration.DiskIopsConfiguration.Iops"])
    ),
  ]);
// ]);

const findId = () =>
  pipe([
    get("FileSystemId"),
    tap((id) => {
      assert(id);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html
export const FSxFileSystem = () => ({
  type: "FileSystem",
  package: "fsx",
  client: "FSx",
  propertiesDefault: {},
  omitProperties: [
    "FileSystemId",
    "OwnerId",
    "CreationTime",
    "FailureDetails",
    "ResourceARN",
    "KmsKeyId",
    "VpcId",
    "SubnetIds",
    "DNSName",
    "Lifecycle",
    "NetworkInterfaceIds",
    "SecurityGroupIds",
    "OntapConfiguration.EndpointIpAddressRange",
    "OntapConfiguration.Endpoints",
    "OntapConfiguration.PreferredSubnetId",
    "OpenZFSConfiguration.RootVolumeId",
    "LustreConfiguration.MountName",
    "WindowsConfiguration.ActiveDirectoryId",
    "WindowsConfiguration.PreferredFileServerIp",
    "WindowsConfiguration.PreferredSubnetId",
    "WindowsConfiguration.RemoteAdministrationEndpoint",
  ],
  findName: findNameInTagsOrId({ findId }),
  findId,
  dependencies: {
    directory: {
      type: "Directory",
      group: "DirectoryService",
      dependencyId: ({ lives, config }) =>
        pipe([get("WindowsConfiguration.ActiveDirectoryId")]),
    },
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("KmsKeyId"),
    },
    logStreamLustre: {
      type: "LogStream",
      group: "CloudWatchLogs",
      dependencyId: ({ lives, config }) =>
        pipe([get("LustreConfiguration.LogConfiguration.Destination")]),
    },
    routeTablesOnTap: {
      type: "RouteTable",
      group: "EC2",
      list: true,
      pathId: "OntapConfiguration.RouteTableIds",
      dependencyIds: ({ lives, config }) =>
        get("OntapConfiguration.RouteTableIds"),
    },
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) => get("SubnetIds"),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe([
          get("NetworkInterfaceIds"),
          flatMap(
            pipe([
              lives.getById({
                type: "NetworkInterface",
                group: "EC2",
                providerName: config.providerName,
              }),
              get("live.Groups"),
              pluck("GroupId"),
            ])
          ),
        ]),
    },
    // CloudWatchLogs::LogStream
  },
  ignoreErrorCodes: ["FileSystemNotFound"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#describeFileSystems-property
  getById: {
    method: "describeFileSystems",
    getField: "FileSystems",
    pickId: pipe([
      tap(({ FileSystemId }) => {
        assert(FileSystemId);
      }),
      ({ FileSystemId }) => ({
        FileSystemIds: [FileSystemId],
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#describeFileSystems-property
  getList: {
    method: "describeFileSystems",
    getParam: "FileSystems",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#createFileSystem-property
  create: {
    method: "createFileSystem",
    pickCreated: ({ payload }) => pipe([get("FileSystem")]),
    configIsUp: { retryCount: 45 * 12, retryDelay: 5e3 },
    isInstanceUp: pipe([
      tap(({ Lifecycle }) => {
        assert(Lifecycle);
      }),
      eq(get("Lifecycle"), "AVAILABLE"),
    ]),
    isInstanceError: pipe([eq(get("Lifecycle"), "FAILED")]),
    getErrorMessage: get("FailureDetails.Message", "error"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#updateFileSystem-property
  update: {
    method: "updateFileSystem",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#deleteFileSystem-property
  destroy: {
    method: "deleteFileSystem",
    pickId,
    shouldRetryOnExceptionMessages: [
      "Cannot delete file system while there is a user initiated backup in progress.",
      "Cannot take backup while",
    ],
    configIsDown: { retryCount: 45 * 12, retryDelay: 5e3 },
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
    dependencies: {
      directory,
      kmsKey,
      routeTablesOnTap,
      subnets,
      securityGroups,
    },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => directory,
        defaultsDeep({
          WindowsConfiguration: {
            ActiveDirectoryId: getField(directory, "DirectoryId"),
          },
        })
      ),
      when(
        () => kmsKey,
        defaultsDeep({
          KmsKeyId: getField(kmsKey, "Arn"),
        })
      ),
      when(
        () => routeTablesOnTap,
        defaultsDeep({
          OntapConfiguration: {
            RouteTableIds: pipe([
              () => routeTablesOnTap,
              map((rt) => getField(rt, "RouteTableId")),
            ])(),
          },
        })
      ),
      when(
        () => securityGroups,
        defaultsDeep({
          SecurityGroupIds: pipe([
            () => securityGroups,
            map((sg) => getField(sg, "GroupId")),
          ])(),
        })
      ),
      when(
        () => subnets,
        defaultsDeep({
          SubnetIds: pipe([
            () => subnets,
            map((subnet) => getField(subnet, "SubnetId")),
          ])(),
        })
      ),
    ])(),
});

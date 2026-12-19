import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, or } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, when } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./FSxCommon.js";

const managedByOther = () =>
  pipe([
    or([
      eq(get("Name"), "fsx_root"),
      eq(get("OpenZFSConfiguration.VolumePath"), "/fsx"),
    ]),
  ]);

const buildArn = () =>
  pipe([
    get("ResourceARN"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ VolumeId }) => {
    assert(VolumeId);
  }),
  pick(["VolumeId"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint }),
  ]);

const findId = () =>
  pipe([
    get("VolumeId"),
    tap((id) => {
      assert(id);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html
export const FSxVolume = () => ({
  type: "Volume",
  package: "fsx",
  client: "FSx",
  managedByOther,
  cannotBeDeleted: managedByOther,
  propertiesDefault: {},
  omitProperties: [
    "VolumeId",
    "CreationTime",
    "Lifecycle",
    "AdministrativeActions",
    "LifecycleTransitionReason",
    "OntapConfiguration.StorageVirtualMachineId",
    "OntapConfiguration.UUID",
    "ResourceARN",
    "FileSystemId",
  ],
  inferName: () => get("Name"),
  findName: () => get("Name"),
  findId,
  dependencies: {
    fileSystem: {
      type: "FileSystem",
      group: "FSx",
      parent: true,
      dependencyId: ({ lives, config }) => get("FileSystemId"),
    },
    storageVirtualMachine: {
      type: "StorageVirtualMachine",
      group: "FSx",
      dependencyId: ({ lives, config }) =>
        get("OntapConfiguration.StorageVirtualMachineId"),
    },
  },
  ignoreErrorCodes: ["VolumeNotFound"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#describeVolumes-property
  getById: {
    method: "describeVolumes",
    getField: "Volumes",
    pickId: pipe([
      tap(({ VolumeId }) => {
        assert(VolumeId);
      }),
      ({ VolumeId }) => ({
        VolumeIds: [VolumeId],
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#describeVolumes-property
  getList: {
    method: "describeVolumes",
    getParam: "Volumes",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#createVolume-property
  create: {
    method: "createVolume",
    pickCreated: ({ payload }) => pipe([get("Volume")]),
    isInstanceUp: pipe([eq(get("Lifecycle"), "CREATED")]),
    isInstanceError: pipe([eq(get("Lifecycle"), "FAILED")]),
    getErrorMessage: get("LifecycleTransitionReason.Message", "error"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#updateVolume-property
  update: {
    method: "updateVolume",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FSx.html#deleteVolume-property
  destroy: {
    shouldRetryOnExceptionMessages: [
      "Cannot delete volume while there is a backup in progress",
      "Cannot take backup while",
    ],
    method: "deleteVolume",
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
    dependencies: { fileSystem, storageVirtualMachine },
    config,
  }) =>
    pipe([
      tap(() => {
        assert(fileSystem);
      }),
      () => otherProps,
      defaultsDeep({
        FileSystemId: getField(fileSystem, "FileSystemId"),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => storageVirtualMachine,
        defaultsDeep({
          OntapConfiguration: {
            StorageVirtualMachineId: getField(
              storageVirtualMachine,
              "StorageVirtualMachineId"
            ),
          },
        })
      ),
    ])(),
});

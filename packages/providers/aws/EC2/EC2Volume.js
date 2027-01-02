import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  find,
  first,
  get,
  isEmpty,
  omit,
  or,
  pick,
  pipe,
  prepend,
  some,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";

import { findLiveById } from "@grucloud/core/generatorUtils.js";

import {
  buildTags,
  findFirstName,
  findNameInTagsOrId,
  findValueInTags,
  hasKeyInTags,
} from "../AwsCommon.js";
import {
  tagResource,
  untagResource,
  buildAvailabilityZone,
} from "./EC2Common.js";

const findId = () =>
  pipe(
    get("VolumeId"),
    tap((id) => {
      assert(id);
    })
  );

const managedByOther = ({ lives, config }) =>
  or(
    hasKeyInTags({
      key: "kubernetes.io/cluster/",
    }),
    pipe(
      tap(() => {
        assert(lives);
      }),
      get("Attachments", []),
      some(({ Device, InstanceId }) =>
        pipe(
          () => InstanceId,
          lives.getById({
            providerName: config.providerName,
            type: "Instance",
            group: "EC2",
          }),

          eq(get("live.RootDeviceName"), Device)
        )()
      )
    )
  );

const cannotBeDeleted = () =>
  pipe(get("Attachments"), first, get("DeleteOnTermination"));

const findNameKubernetes = ({ lives, config }) =>
  pipe(
    switchCase(
      managedByOther({ lives, config }),
      pipe(
        findValueInTags({ key: "kubernetes.io/created-for/pvc/name" }),

        unless(isEmpty, prepend("kubernetes-"))
      ),
      undefined
    )
  );

const findNameEC2 = ({ lives, config }) =>
  switchCase(
    managedByOther({ lives, config }),
    pipe(
      get("Attachments"),
      first,
      get("InstanceId"),
      lives.getById({
        providerName: config.providerName,
        type: "Instance",
        group: "EC2",
      }),
      get("name"),
      prepend("vol-")
    ),
    undefined
  );

const findName = (params) =>
  pipe(
    findFirstName([
      findNameKubernetes(params),
      findNameEC2(params),
      findNameInTagsOrId({ findId })(params),
    ]),
    tap((name) => {
      assert(name, "should have a name");
    })
  );

const setupEbsVolume = ({
  deviceMounted = "/dev/xvdf",
  mountPoint = "/data",
}) => `#!/bin/bash
echo "Mounting ${deviceMounted}"
while ! ls ${deviceMounted} > /dev/null
do 
  sleep 1
done
if [ \`file -s ${deviceMounted} | cut -d ' ' -f 2\` = 'data' ]
then
  echo "Formatting ${deviceMounted}"
  mkfs.xfs ${deviceMounted}
fi
mkdir -p ${mountPoint}
mount ${deviceMounted} ${mountPoint}
echo ${deviceMounted} ${mountPoint} defaults,nofail 0 2 >> /etc/fstab
`;

const pickId = pipe(
  tap(({ VolumeId }) => {
    assert(VolumeId);
  }),
  pick(["VolumeId"])
);

const assignArn = ({ config }) =>
  pipe(
    tap((params) => {
      assert(config);
    }),
    assign({
      Arn: pipe(
        tap(({ VolumeId }) => {
          assert(VolumeId);
        }),
        ({ VolumeId }) =>
          `arn:${config.partition}:ec2:${
            config.region
          }:${config.accountId()}:volume/${VolumeId}`
      ),
    })
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignArn({ config })
  );

// For the deployment, and for the cost
const volumeDefaults = defaultsDeep({ Size: 10, VolumeType: "standard" });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2Volume = ({ cost }) => ({
  type: "Volume",
  cost: cost.costOf(
    pipe(volumeDefaults, ({ VolumeType, Size }) => [
      cost.volumeItem({ VolumeType, size: Size }),
    ])
  ),
  package: "ec2",
  client: "EC2",
  findName,
  findId,
  ignoreErrorCodes: ["InvalidVolume.NotFound"],
  omitProperties: [
    "Attachments",
    "Encrypted",
    "SnapshotId",
    "VolumeId",
    "Device",
    "Arn",
  ],
  propertiesDefault: {
    MultiAttachEnabled: false,
  },
  setupEbsVolume,
  filterLive: () =>
    pipe(
      assign({
        AvailabilityZone: buildAvailabilityZone,
      })
    ),
  //TODO do we need that ?
  ignoreResource:
    ({ lives }) =>
    (resource) =>
      pipe(
        () => resource,
        or(
          get("managedByOther"),
          pipe(
            get("live.Attachments"),

            some(({ Device, InstanceId }) =>
              pipe(
                () => InstanceId,
                findLiveById({
                  type: "Instance",
                  group: "EC2",
                  lives,
                  providerName: resource.providerName,
                }),
                eq(get("live.RootDeviceName"), Device)
              )()
            )
          )
        )
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#getVolume-property
  getById: {
    pickId: ({ VolumeId }) => ({ VolumeIds: [VolumeId] }),
    method: "describeVolumes",
    getField: "Volumes",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#listVolumes-property
  getList: {
    method: "describeVolumes",
    getParam: "Volumes",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createVolume-property
  create: {
    filterPayload: omit(["Device"]),
    method: "createVolume",
    isInstanceUp: eq(get("State"), "available"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteVolume-property
  destroy: {
    pickId,
    method: "deleteVolume",
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource: tagResource, untagResource: untagResource }),
  cannotBeDeleted,
  managedByOther,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies,
    config,
  }) =>
    pipe(
      () => otherProps,
      volumeDefaults,
      defaultsDeep({
        Device: "/dev/sdf",
        AvailabilityZone: `${config.region}a`,
        TagSpecifications: [
          {
            ResourceType: "volume",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      })
    )(),
});

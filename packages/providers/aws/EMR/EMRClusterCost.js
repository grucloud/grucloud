// What an EMR cluster costs: the fee of EMR, the instances of EC2 and their volumes
// https://aws.amazon.com/emr/pricing
import {
  all,
  eq,
  filter,
  flatMap,
  get,
  identity,
  isEmpty,
  lte,
  map,
  not,
  pipe,
  switchCase,
} from "riocuru";

const MINIMUM = { minimumSeconds: 60 };

// "emr-6.10.0" => 6010, and NaN for another label
const toRelease = pipe(
  get("ReleaseLabel", "emr-7.0.0"),
  (label) => /^emr-(\d+)\.(\d+)/.exec(label) ?? [],
  ([, major, minor]) => Number(major) * 1000 + Number(minor)
);

// https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-storage.html
const toRootVolume = pipe(
  toRelease,
  all({
    VolumeType: switchCase(lte(6015), "gp3", "gp2"),
    size: switchCase(Number.isNaN, NaN, lte(6010), 15, 10),
  })
);

// A spot instance has no fixed price.
const toTenancy = switchCase(eq(get("Market"), "SPOT"), "Spot", "Instance");

const attachedVolumes =
  ({ volumeItem }) =>
  ({ EbsConfiguration, InstanceCount, InstanceRole }) =>
    pipe(
      EbsConfiguration,
      get("EbsBlockDeviceConfigs", []),
      map(({ VolumeSpecification = {}, VolumesPerInstance = 1 }) => ({
        ...volumeItem({
          VolumeType: VolumeSpecification.VolumeType,
          size: VolumeSpecification.SizeInGB,
          count: InstanceCount * VolumesPerInstance,
        }),
        name: `${InstanceRole} volume`,
      }))
    );

// EMR chooses them from the size of the instance, unless it has its own disks.
const defaultVolumes = ({ InstanceRole }) => [
  { name: `${InstanceRole} default volumes`, month: ["Volume", "default"] },
];

const groupItems =
  ({ volumeItem, rootVolume }) =>
  (group) => [
    {
      name: `${group.InstanceRole} EMR fee`,
      hour: ["EMR", group.InstanceType],
      quantity: group.InstanceCount,
      ...MINIMUM,
    },
    {
      name: `${group.InstanceRole} instance`,
      hour: [toTenancy(group), group.InstanceType],
      quantity: group.InstanceCount,
      ...MINIMUM,
    },
    {
      ...volumeItem({ ...rootVolume, count: group.InstanceCount }),
      name: `${group.InstanceRole} root volume`,
    },
    ...pipe(
      group,
      switchCase(
        pipe(get("EbsConfiguration.EbsBlockDeviceConfigs"), isEmpty),
        defaultVolumes,
        attachedVolumes({ volumeItem })
      )
    ),
  ];

// A task group often starts without instances, and grows with the load.
const hasInstances = not(eq(get("InstanceCount"), 0));

// The instance fleets choose their instances when they start.
const UNKNOWN = [{ name: "instances", hour: ["EMR", "fleet"] }];

// cost: cost.costOf(clusterItems(cost))
export const clusterItems =
  ({ volumeItem }) =>
  ({ EbsRootVolumeSize, ReleaseLabel, Instances }) =>
    pipe(
      Instances,
      get("InstanceGroups", []),
      filter(hasInstances),
      flatMap(
        groupItems({
          volumeItem,
          rootVolume: {
            ...toRootVolume({ ReleaseLabel }),
            ...(EbsRootVolumeSize && { size: EbsRootVolumeSize }),
          },
        })
      ),
      switchCase(isEmpty, UNKNOWN, identity)
    );

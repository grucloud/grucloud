// What a domain costs: its nodes, and the volumes of the data nodes. AWS bills each partial hour as a full one.
// https://aws.amazon.com/opensearch-service/pricing
import {
  all,
  eq,
  filter,
  flatten,
  get,
  map,
  not,
  pipe,
  switchCase,
} from "riocuru";

const nodeItem = ({ name, Type, Count = NaN }) => ({
  name,
  hour: ["SearchInstance", Type],
  quantity: Count,
});

const dataNodes = ({ ClusterConfig }) => [
  nodeItem({
    name: "data nodes",
    Type: ClusterConfig.InstanceType,
    Count: ClusterConfig.InstanceCount ?? 1,
  }),
];

const masterNodes = pipe(
  get("ClusterConfig"),
  switchCase(
    get("DedicatedMasterEnabled"),
    ({ DedicatedMasterType, DedicatedMasterCount }) => [
      nodeItem({
        name: "master nodes",
        Type: DedicatedMasterType,
        Count: DedicatedMasterCount,
      }),
    ],
    []
  )
);

const warmNodes = pipe(
  get("ClusterConfig"),
  switchCase(
    get("WarmEnabled"),
    ({ WarmType, WarmCount }) => [
      nodeItem({ name: "warm nodes", Type: WarmType, Count: WarmCount }),
    ],
    []
  )
);

// The dedicated coordinator nodes
const optionalNodes = pipe(
  get("ClusterConfig.NodeOptions", []),
  filter(get("NodeConfig.Enabled")),
  map(({ NodeType, NodeConfig: { Type, Count } }) =>
    nodeItem({ name: `${NodeType} nodes`, Type, Count })
  )
);

const volumeItem = ({
  ClusterConfig: { InstanceCount = 1 },
  EBSOptions: { VolumeType = "gp2", VolumeSize = NaN },
}) => ({
  name: "volumes",
  month: ["SearchVolume", VolumeType],
  quantity: InstanceCount * VolumeSize,
});

const iopsItem = ({
  ClusterConfig: { InstanceCount = 1 },
  EBSOptions: { Iops = NaN },
}) => ({
  name: "IOPS",
  month: ["SearchIops", "io1"],
  quantity: InstanceCount * Iops,
});

// Some instances have their own disks instead, as by default.
const volumes = switchCase(
  not(get("EBSOptions.EBSEnabled")),
  [],
  eq(get("EBSOptions.VolumeType"), "io1"),
  all([volumeItem, iopsItem]),
  all([volumeItem])
);

// cost: cost.costOf(domainItems)
export const domainItems = pipe(
  ({ ClusterConfig = {}, EBSOptions = {} }) => ({ ClusterConfig, EBSOptions }),
  all([dataNodes, masterNodes, warmNodes, optionalNodes, volumes]),
  flatten
);

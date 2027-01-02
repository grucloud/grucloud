// What the file systems cost: the storage, the throughput and the IOPS which are provisioned
// https://aws.amazon.com/fsx/pricing
import {
  eq,
  filter,
  get,
  isIn,
  lt,
  map,
  or,
  pipe,
  startsWith,
  switchCase,
} from "riocuru";

// The deployment types in the price lists
const DEPLOYMENTS = {
  WINDOWS: {
    SINGLE_AZ_1: "SAZ",
    SINGLE_AZ_2: "SAZ",
    MULTI_AZ_1: "MultiAZ",
  },
  ONTAP: {
    SINGLE_AZ_1: "SAZ_2N",
    SINGLE_AZ_2: "SAZ_2N2",
    SINGLE_AZ_3: "SAZ_2N3",
    MULTI_AZ_1: "MAZ",
    MULTI_AZ_2: "MAZ2",
    MULTI_AZ_3: "MAZ3",
  },
  OPENZFS: {
    SINGLE_AZ_1: "SAZ",
    SINGLE_AZ_2: "SAZ2",
    SINGLE_AZ_HA_1: "SAZ_HA",
    SINGLE_AZ_HA_2: "SAZ_HA2",
    MULTI_AZ_1: "MAZ",
  },
};

const CONFIGURATIONS = {
  WINDOWS: "WindowsConfiguration",
  ONTAP: "OntapConfiguration",
  OPENZFS: "OpenZFSConfiguration",
};

// Lustre and OpenZFS are billed by the second, Windows and ONTAP by the hour.
const minimumOf = switchCase(
  pipe(get("FileSystemType"), isIn(["LUSTRE", "OPENZFS"])),
  { minimumSeconds: 1 },
  {}
);

const IOPS_PER_GB = 3;

// { FileSystemType, StorageCapacity, WindowsConfiguration } => what the items need
const toFileSystem = ({
  FileSystemType,
  StorageCapacity = NaN,
  StorageType = "SSD",
  ...others
}) =>
  pipe(
    others,
    get(CONFIGURATIONS[FileSystemType], {}),
    ({ DeploymentType = "SINGLE_AZ_1", ...configuration }) => ({
      ...configuration,
      FileSystemType,
      StorageCapacity,
      StorageType,
      deployment: pipe(DEPLOYMENTS, get([FileSystemType, DeploymentType])),
    })
  );

const storageItem = ({
  FileSystemType,
  StorageCapacity,
  StorageType,
  deployment,
}) => ({
  name: "storage",
  month: ["Storage", FileSystemType, deployment, StorageType],
  quantity: StorageCapacity,
});

const throughputItem = ({
  FileSystemType,
  deployment,
  HAPairs = 1,
  ThroughputCapacityPerHAPair = NaN,
  ThroughputCapacity = ThroughputCapacityPerHAPair * HAPairs,
}) => ({
  name: "throughput",
  month: ["Throughput", FileSystemType, deployment],
  quantity: ThroughputCapacity,
});

// The price of the storage includes 3 IOPS per GB.
const iopsItem = ({
  FileSystemType,
  StorageCapacity,
  deployment,
  DiskIopsConfiguration: { Iops = NaN },
}) => ({
  name: "IOPS",
  month: ["Iops", FileSystemType, deployment],
  quantity: Iops - StorageCapacity * IOPS_PER_GB,
});

const isProvisioned = eq(get("DiskIopsConfiguration.Mode"), "USER_PROVISIONED");

// Keeps NaN, for an unknown price
const isBilled = pipe(get("quantity"), or(Number.isNaN, lt(0)));

const paidIops = switchCase(
  isProvisioned,
  pipe(iopsItem, (item) => [item], filter(isBilled)),
  []
);

const serverItems = pipe(toFileSystem, (fileSystem) => [
  storageItem(fileSystem),
  throughputItem(fileSystem),
  ...paidIops(fileSystem),
]);

// "SSD.125", or "HDD.12.RC20" with a cache: the throughput is in the price of the storage.
const toLustreStorage = switchCase(
  pipe(get("DeploymentType", "SCRATCH_1"), startsWith("SCRATCH")),
  "SCRATCH",
  eq(get("DriveCacheType"), "READ"),
  ({ PerUnitStorageThroughput }) => `HDD.${PerUnitStorageThroughput}.RC20`,
  ({ StorageType, PerUnitStorageThroughput }) =>
    `${StorageType}.${PerUnitStorageThroughput}`
);

const lustreItems = ({
  StorageCapacity = NaN,
  StorageType = "SSD",
  LustreConfiguration,
}) => [
  {
    name: "storage",
    month: [
      "Storage",
      "LUSTRE",
      toLustreStorage({ StorageType, ...LustreConfiguration }),
    ],
    quantity: StorageCapacity,
  },
];

export const fileSystemItems = (fileSystem) =>
  pipe(
    fileSystem,
    switchCase(eq(get("FileSystemType"), "LUSTRE"), lustreItems, serverItems),
    map((item) => ({ ...item, ...minimumOf(fileSystem) }))
  );

const CACHE_METADATA = 2400;

// The storage of the metadata is billed too.
export const cacheItems = ({
  StorageCapacity = NaN,
  LustreConfiguration: {
    MetadataConfiguration: { StorageCapacity: metadata = CACHE_METADATA } = {},
  } = {},
}) => [
  {
    name: "storage",
    month: ["Storage", "CACHE"],
    quantity: StorageCapacity + metadata,
    minimumSeconds: 1,
  },
];

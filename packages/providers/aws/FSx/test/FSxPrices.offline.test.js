import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../FSxSpec.js";
import priceLists from "../FSxPriceLists.js";

const { Iops, Storage, Throughput } = readPrices("FSx").month;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "FileSystem";

const lustre = {
  FileSystemType: "LUSTRE",
  StorageCapacity: 1200,
  StorageType: "SSD",
};

const LUSTRE = [
  { LustreConfiguration: {}, price: Storage.LUSTRE.SCRATCH },
  {
    LustreConfiguration: { DeploymentType: "SCRATCH_2" },
    price: Storage.LUSTRE.SCRATCH,
  },
  {
    LustreConfiguration: {
      DeploymentType: "PERSISTENT_2",
      PerUnitStorageThroughput: 125,
    },
    price: Storage.LUSTRE["SSD.125"],
  },
  {
    StorageType: "HDD",
    LustreConfiguration: {
      DeploymentType: "PERSISTENT_1",
      DriveCacheType: "NONE",
      PerUnitStorageThroughput: 12,
    },
    price: Storage.LUSTRE["HDD.12"],
  },
  {
    StorageType: "HDD",
    LustreConfiguration: {
      DeploymentType: "PERSISTENT_1",
      DriveCacheType: "READ",
      PerUnitStorageThroughput: 40,
    },
    price: Storage.LUSTRE["HDD.40.RC20"],
  },
];

const openzfs = (OpenZFSConfiguration) => ({
  FileSystemType: "OPENZFS",
  StorageCapacity: 64,
  StorageType: "SSD",
  OpenZFSConfiguration: { ThroughputCapacity: 160, ...OpenZFSConfiguration },
});

const assertFree = forEach((type) => assertPriced({ type, expected: [] }));

describe("FSxPrices", () => {
  it("Lustre: the storage, whose price depends on its throughput", () =>
    pipe(
      LUSTRE,
      forEach(({ price, ...others }) =>
        assertPriced({
          type,
          properties: { ...lustre, ...others },
          expected: [price * 1200],
        })
      )
    ));

  it("OpenZFS: the storage and the throughput", () => {
    assertPriced({
      type,
      properties: openzfs({
        DeploymentType: "SINGLE_AZ_HA_2",
        DiskIopsConfiguration: { Mode: "AUTOMATIC", Iops: 192 },
      }),
      expected: [
        Storage.OPENZFS.SAZ_HA2.SSD * 64,
        Throughput.OPENZFS.SAZ_HA2 * 160,
      ],
    });
  });

  it("Windows, on hard disks in several zones", () => {
    assertPriced({
      type,
      properties: {
        FileSystemType: "WINDOWS",
        StorageCapacity: 2000,
        StorageType: "HDD",
        WindowsConfiguration: {
          DeploymentType: "MULTI_AZ_1",
          ThroughputCapacity: 32,
        },
      },
      expected: [
        Storage.WINDOWS.MultiAZ.HDD * 2000,
        Throughput.WINDOWS.MultiAZ * 32,
      ],
    });
  });

  // An example of https://aws.amazon.com/fsx/netapp-ontap/pricing
  it("ONTAP bills the IOPS above 3 per GB", () => {
    assertPriced({
      type,
      properties: {
        FileSystemType: "ONTAP",
        StorageCapacity: 3584,
        OntapConfiguration: {
          DeploymentType: "SINGLE_AZ_1",
          DiskIopsConfiguration: { Mode: "USER_PROVISIONED", Iops: 20000 },
          ThroughputCapacity: 512,
        },
      },
      expected: [
        Storage.ONTAP.SAZ_2N.SSD * 3584,
        Throughput.ONTAP.SAZ_2N * 512,
        Iops.ONTAP.SAZ_2N * 9248,
      ],
    });
  });

  it("does not bill the included IOPS, and counts the HA pairs", () => {
    assertPriced({
      type,
      properties: {
        FileSystemType: "ONTAP",
        StorageCapacity: 1024,
        OntapConfiguration: {
          DeploymentType: "SINGLE_AZ_2",
          DiskIopsConfiguration: { Mode: "USER_PROVISIONED", Iops: 3072 },
          HAPairs: 2,
          ThroughputCapacityPerHAPair: 1536,
        },
      },
      expected: [
        Storage.ONTAP.SAZ_2N2.SSD * 1024,
        Throughput.ONTAP.SAZ_2N2 * 3072,
      ],
    });
  });

  it("does not know the storage of Intelligent-Tiering", () => {
    assertMonthly({
      type,
      properties: {
        ...openzfs({ DeploymentType: "MULTI_AZ_1" }),
        StorageType: "INTELLIGENT_TIERING",
      },
      expected: [NaN, Throughput.OPENZFS.MAZ * 160],
    });
  });

  // An example of https://aws.amazon.com/filecache/pricing
  it("FileCache with the storage of its metadata", () => {
    assertPriced({
      type: "FileCache",
      properties: { StorageCapacity: 7200 },
      expected: [Storage.CACHE * 9600],
    });
  });

  it("bills Lustre by the second, and Windows for 1 hour at least", () => {
    assertMinimum({
      type,
      properties: lustre,
      expected: [(Storage.LUSTRE.SCRATCH * 1200) / 730 / 3600],
    });
    assertMinimum({
      type,
      properties: {
        FileSystemType: "WINDOWS",
        StorageCapacity: 32,
        WindowsConfiguration: { ThroughputCapacity: 8 },
      },
      expected: [
        (Storage.WINDOWS.SAZ.SSD * 32) / 730,
        (Throughput.WINDOWS.SAZ * 8) / 730,
      ],
    });
  });

  it("has free resources", () => {
    assertFree([
      "DataRepositoryAssociation",
      "Snapshot",
      "StorageVirtualMachine",
      "Volume",
    ]);
  });

  it("does not take the storage which grows, nor the backups", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "USE1-Storage.MAZ:SSD",
          operation: "CreateFileSystem:ONTAP",
          unit: "GB-Mo",
        },
        {
          usage: "USE1-Storage.MAZ:CPoolStd",
          operation: "CreateFileSystem:ONTAP",
          unit: "GB-Mo",
          price: 2,
        },
        {
          usage: "USE1-Storage.P2:INT_FA",
          operation: "CreateFileSystem:Lustre",
          unit: "GB-Mo",
          price: 3,
        },
        {
          usage: "USE1-BackupUsage",
          operation: "CreateFileSystem:Windows",
          unit: "GB-Mo",
          price: 4,
        },
      ],
      expected: [
        { path: ["month", "Storage", "ONTAP", "MAZ", "SSD"], price: 1 },
      ],
    });
  });

  it("does not know the provisioned IOPS without their number", () => {
    assertMonthly({
      type,
      properties: openzfs({
        DeploymentType: "SINGLE_AZ_1",
        DiskIopsConfiguration: { Mode: "USER_PROVISIONED" },
      }),
      expected: [
        Storage.OPENZFS.SAZ.SSD * 64,
        Throughput.OPENZFS.SAZ * 160,
        NaN,
      ],
    });
  });
});

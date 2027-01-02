// The prices of AWS that scripts/fetchPrices.js writes in FSxPrices.json
import {
  all,
  endsWith,
  get,
  identity,
  isIn,
  last,
  pipe,
  replace,
  split,
  switchCase,
  toUpperCase,
} from "riocuru";

// "CreateFileSystem:OpenZFS" => "OPENZFS"
const toFileSystemType = pipe(get("operation"), split(":"), last, toUpperCase);

// "Storage.SAZ2:SSD" => "SAZ2", and "Storage" for a single zone of Windows
const toDeployment = pipe(
  get("usage"),
  split(/[.:]/),
  ([, deployment]) => deployment,
  switchCase(isIn([undefined, "HDD"]), "SAZ", identity)
);

const toMedia = switchCase(pipe(get("usage"), endsWith("HDD")), "HDD", "SSD");

const toKind = pipe(get("usage"), split("."), ([kind]) => KINDS[kind]);

const KINDS = {
  Storage: "Storage",
  ThroughputCapacity: "Throughput",
  ProvisionedSSDIOPS: "Iops",
};

const isNotLustre = /^CreateFileSystem:(ONTAP|OpenZFS|Windows)$/;

export default [
  {
    offer: "AmazonFSx",
    words: /CreateFile/,
    rules: [
      // "Storage" is for the scratch file systems, "Storage.SSD.125" for 125 MB/s per TiB
      {
        usage: /^Storage(\.(SSD|HDD)\..+)?$/,
        operation: /^CreateFileSystem:Lustre$/,
        toPath: pipe(
          get("usage"),
          replace(/^Storage$/, "Storage.SCRATCH"),
          replace("Storage.", ""),
          (storage) => ["month", "Storage", "LUSTRE", storage]
        ),
      },
      {
        usage: /^Storage\.1000$/,
        operation: /^CreateFileCache:Lustre$/,
        toPath: () => ["month", "Storage", "CACHE"],
      },
      // "Storage.SAZ2:SSD", or "Storage" for the SSD of Windows in a single zone
      {
        usage: /^Storage(\.\w+)?(:(SSD|HDD))?$/,
        operation: isNotLustre,
        toPath: all([
          () => "month",
          () => "Storage",
          toFileSystemType,
          toDeployment,
          toMedia,
        ]),
      },
      // "ThroughputCapacity.SAZ2"
      {
        usage: /^(ThroughputCapacity|ProvisionedSSDIOPS)(\.\w+)?$/,
        operation: isNotLustre,
        toPath: all([() => "month", toKind, toFileSystemType, toDeployment]),
      },
    ],
  },
];

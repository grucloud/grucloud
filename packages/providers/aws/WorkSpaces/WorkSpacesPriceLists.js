// The prices of AWS that scripts/fetchPrices.js writes in WorkSpacesPrices.json
import { get, includes, pipe, replace, switchCase, toUpperCase } from "riocuru";

// The start of the usages of each system: "AW-HWB2-3-AutoStop-User", "AW-HW-5"
const SYSTEMS = {
  "": "Windows",
  B: "WindowsBYOL",
  L: "AmazonLinux",
  U: "Ubuntu",
  RH: "RedHat",
  RL: "Rocky",
};

const toSystem = pipe(
  get("usage"),
  replace(/^AW-HW(B|L|U|RH|RL)?.*$/, "$1"),
  (code) => pipe(SYSTEMS, get([code]))
);

// "Graphics.g6f.2xlarge (8 vCPU, …" => "GRAPHICS_G6F_2XLARGE"
const toComputeType = pipe(
  get("bundle"),
  replace(/^General Purpose \(16 .*/, "GeneralPurpose.4xlarge"),
  replace(/^General Purpose \(32 .*/, "GeneralPurpose.8xlarge"),
  replace(/ \(.*/, ""),
  replace(/\./g, "_"),
  toUpperCase
);

const toRunningMode = pipe(
  get("usage"),
  switchCase(includes("AutoStop"), "AUTO_STOP", "ALWAYS_ON")
);

export default [
  {
    offer: "AmazonWorkSpaces",
    words: /AW-HW/,
    columns: {
      bundle: "bundle description",
      root: "rootvolume",
      user: "uservolume",
    },
    rules: [
      // The GB above the biggest volumes of the bundles
      {
        usage: /^AW-HW-(Root|User)-Usage$/,
        toPath: () => ["month", "Volume"],
      },
      // Without the hours of an AutoStop one, the pools and the standby ones
      {
        usage: /^(?!.*(Usage|Standby|Pools))AW-HW(B|L|U|RH|RL)?[-\d]/,
        toPath: (line) => [
          "month",
          "Workspace",
          toSystem(line),
          toRunningMode(line),
          toComputeType(line),
          `${parseInt(line.root, 10)}-${parseInt(line.user, 10)}`,
        ],
      },
    ],
  },
];

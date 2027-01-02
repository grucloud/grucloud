// The prices of AWS that scripts/fetchPrices.js writes in ECSPrices.json
import { get, match, pipe } from "riocuru";

// The usage of the price list => the platform
const PLATFORMS = { ARM: "arm64", Windows: "windows" };

const toPlatform = pipe(
  get("usage"),
  match(/^Fargate-(ARM|Windows)-/),
  get([1]),
  (name) => pipe(PLATFORMS, get([name], "x86_64"))
);

export default [
  {
    offer: "AmazonECS",
    words: /Fargate-/,
    rules: [
      {
        usage: /^Fargate-(ARM-|Windows-)?vCPU-Hours:perCPU$/,
        toPath: (line) => ["hour", "FargateCpu", toPlatform(line)],
      },
      {
        usage: /^Fargate-(ARM-|Windows-)?GB-Hours$/,
        toPath: (line) => ["hour", "FargateMemory", toPlatform(line)],
      },
      {
        usage: /^Fargate-Windows-OS-Hours:perCPU$/,
        toPath: () => ["hour", "FargateWindowsLicense"],
      },
      {
        usage: /^Fargate-EphemeralStorage-GB-Hours$/,
        toPath: () => ["hour", "FargateStorage"],
      },
    ],
  },
];

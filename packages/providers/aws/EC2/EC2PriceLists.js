// The prices of AWS that scripts/fetchPrices.js writes in EC2Prices.json
import { get, last, pipe, split } from "riocuru";

const VOLUMES = {
  "EBS:VolumeUsage": "standard",
  "EBS:VolumeUsage.gp2": "gp2",
  "EBS:VolumeUsage.gp3": "gp3",
  "EBS:VolumeUsage.sc1": "sc1",
  "EBS:VolumeUsage.st1": "st1",
};

export default [
  {
    offer: "AmazonEC2",
    words: /NatGateway-Hours|BoxUsage:[^"]+","RunInstances"|EBS:VolumeUsage/,
    rules: [
      {
        usage: /^NatGateway-Hours$/,
        operation: /^NatGateway$/,
        toPath: () => ["hour", "NatGateway"],
      },
      // RunInstances without suffix is Linux.
      {
        usage: /^BoxUsage:/,
        operation: /^RunInstances$/,
        toPath: ({ usage }) => [
          "hour",
          "Instance",
          pipe(usage, split(":"), last),
        ],
      },
      {
        usage: /^EBS:VolumeUsage(\.(gp2|gp3|sc1|st1))?$/,
        toPath: ({ usage }) => ["month", "Volume", pipe(VOLUMES, get([usage]))],
      },
    ],
  },
  {
    offer: "AmazonVPC",
    words: /PublicIPv4:InUseAddress/,
    rules: [
      {
        usage: /^PublicIPv4:InUseAddress$/,
        toPath: () => ["hour", "PublicAddress"],
      },
    ],
  },
];

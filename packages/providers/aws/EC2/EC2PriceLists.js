// The prices of AWS that scripts/fetchPrices.js writes in EC2Prices.json
import { eq, get, last, pipe, split, switchCase } from "riocuru";

const VOLUMES = {
  "EBS:VolumeUsage": "standard",
  "EBS:VolumeUsage.gp2": "gp2",
  "EBS:VolumeUsage.gp3": "gp3",
  "EBS:VolumeUsage.sc1": "sc1",
  "EBS:VolumeUsage.st1": "st1",
};

// The usages of the price list => TunnelBandwidth
const VPN = {
  "VPN-Usage-Hours:ipsec.1": "standard",
  "VPN-large-Usage-Hours:ipsec.1": "large",
  "VPN-concentrator-site-Usage-Hours:ipsec.1": "concentrator",
};

// The usages of the price list => VpcEndpointType
const ENDPOINTS = {
  "VpcEndpoint-Hours": "Interface",
  "VpcEndpoint-GWLBE-Hours": "GatewayLoadBalancer",
  "VpcEndpoint-Resource-Hours": "Resource",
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
    words:
      /PublicIPv4:InUseAddress|TransitGatewayVPC|VpnConnection|ClientVPN-EndpointHours|VpcEndpoint-/,
    rules: [
      {
        usage: /^PublicIPv4:InUseAddress$/,
        toPath: () => ["hour", "PublicAddress"],
      },
      // The other attachments have the same price.
      {
        usage: /^TransitGateway-Hours$/,
        operation: /^TransitGatewayVPC$/,
        toPath: () => ["hour", "TransitGatewayAttachment"],
      },
      {
        usage: /^VPN-(large-|concentrator-site-)?Usage-Hours:ipsec\.1$/,
        operation: /^CreateVpnConnection$/,
        toPath: ({ usage }) => [
          "hour",
          "VpnConnection",
          pipe(VPN, get([usage])),
        ],
      },
      {
        usage: /^ClientVPN-EndpointHours$/,
        toPath: () => ["hour", "ClientVpnAssociation"],
      },
      {
        usage: /^VpcEndpoint-(GWLBE-|Resource-)?Hours$/,
        toPath: ({ usage }) => [
          "hour",
          "VpcEndpoint",
          pipe(ENDPOINTS, get([usage])),
        ],
      },
    ],
  },
  {
    offer: "AmazonVPC",
    columns: { from: "startingrange" },
    words:
      /PublicIPv4:ContiguousBlock|ENI-Mirror|Analysis-Runs|VerifiedAccess-(non-HTTP-)?App-Hours/,
    rules: [
      // For each address
      {
        usage: /^PublicIPv4:ContiguousBlock$/,
        toPath: () => ["hour", "IpamPublicAddress"],
      },
      { usage: /^ENI-Mirror$/, toPath: () => ["hour", "TrafficMirror"] },
      // For a single run
      {
        usage: /^Analysis-Runs$/,
        toPath: () => ["month", "NetworkInsightsAnalysis"],
      },
      // The next hours, above 200 endpoints, cost less
      {
        usage: /^VerifiedAccess-App-Hours$/,
        toPath: switchCase(
          eq(get("from"), "0"),
          () => ["hour", "VerifiedAccessEndpoint", "http"],
          undefined
        ),
      },
      {
        usage: /^VerifiedAccess-non-HTTP-App-Hours$/,
        toPath: () => ["hour", "VerifiedAccessEndpoint", "tcp"],
      },
    ],
  },
  // For the accelerated VPN
  {
    offer: "AWSGlobalAccelerator",
    region: "aws-other",
    words: /Global-Accelerator-fixed-fee/,
    rules: [
      {
        usage: /^Global-Accelerator-fixed-fee$/,
        toPath: () => ["hour", "VpnAccelerator"],
      },
    ],
  },
];

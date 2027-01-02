// What the transit gateways, the VPN and the VPC endpoints cost: AWS bills each partial hour as a full one
// https://aws.amazon.com/transit-gateway/pricing
// https://aws.amazon.com/vpn/pricing
// https://aws.amazon.com/privatelink/pricing
import {
  all,
  and,
  applyTo,
  eq,
  flatten,
  get,
  isIn,
  isNil,
  noop,
  or,
  pipe,
  switchCase,
} from "riocuru";
import { dependencyProperties, subnetCount } from "../AwsCost.js";

const findDependency = (name) =>
  pipe(get("dependencies"), applyTo(), get(name));

// cost: cost.costOf(attachmentItems)
export const attachmentItems = () => [
  { name: "attachment", hour: ["TransitGatewayAttachment"] },
];

// The requester is this account.
const toOwners = ({ accountId = noop }) =>
  all({
    requester: get("RequesterTgwInfo.OwnerId", accountId()),
    accepter: get("AccepterTgwInfo.OwnerId"),
  });

const toAttachmentCount = switchCase(
  pipe(get("accepter"), isNil),
  NaN,
  eq(get("requester"), get("accepter")),
  2,
  1
);

// The owner of each of the two gateways pays an attachment.
// cost: cost.costWith(peeringItems)
export const peeringItems = ({ config }) =>
  pipe(toOwners(config), toAttachmentCount, (quantity) => [
    { name: "attachments", hour: ["TransitGatewayAttachment"], quantity },
  ]);

const connectionItems = (properties) => [
  {
    name: "connection",
    hour: [
      "VpnConnection",
      pipe(properties, get("Options.TunnelBandwidth", "standard")),
    ],
  },
];

// An accelerated VPN has one accelerator for each of its two tunnels.
const acceleratorItems = switchCase(
  get("Options.EnableAcceleration"),
  [{ name: "accelerators", hour: ["VpnAccelerator"], quantity: 2 }],
  []
);

// Its attachment to a transit gateway is an addition, the one to a virtual private gateway is not.
const vpnAttachmentItems = switchCase(
  findDependency("transitGateway"),
  attachmentItems,
  []
);

// cost: cost.costWith(vpnConnectionItems)
export const vpnConnectionItems = (context) =>
  switchCase(
    get("VpnConcentratorId"),
    [{ name: "connection", hour: ["VpnConnection", "concentrator"] }],
    pipe(
      all([
        connectionItems,
        acceleratorItems,
        () => vpnAttachmentItems(context),
      ]),
      flatten
    )
  );

// cost: cost.costOf(clientVpnItems), for each subnet
export const clientVpnItems = () => [
  { name: "association", hour: ["ClientVpnAssociation"] },
];

// An interface endpoint has a network interface in each of its subnets.
const endpointItem = ({ type, quantity }) => ({
  name: "endpoint",
  hour: ["VpcEndpoint", type],
  quantity,
});

// cost: cost.costWith(interfaceEndpointItems), for the endpoints of the other services
export const interfaceEndpointItems = (context) => () => [
  endpointItem({ type: "Interface", quantity: subnetCount(context) }),
];

// cost: cost.costOf(singleEndpointItems), when the service chooses one of the subnets
export const singleEndpointItems = () => [
  endpointItem({ type: "Interface", quantity: 1 }),
];

// A gateway one, for S3 and DynamoDB, is free. The price of a service network is the one of VPC Lattice.
export const vpcEndpointItems = (context) =>
  pipe(
    get("VpcEndpointType", "Gateway"),
    switchCase(
      eq("Gateway"),
      [],
      isIn(["Interface", "GatewayLoadBalancer"]),
      (type) => [endpointItem({ type, quantity: subnetCount(context) })],
      (type) => [endpointItem({ type, quantity: 1 })]
    )
  );

// cost: cost.costOf(trafficMirrorItems)
export const trafficMirrorItems = () => [
  { name: "mirrored interface", hour: ["TrafficMirror"] },
];

// The endpoints to a CIDR or to a database only have TCP.
const toProtocol = switchCase(
  or(get("CidrOptions"), get("RdsOptions")),
  "tcp",
  ({ LoadBalancerOptions, NetworkInterfaceOptions }) =>
    LoadBalancerOptions?.Protocol ?? NetworkInterfaceOptions?.Protocol
);

const toApplication = pipe(
  toProtocol,
  switchCase(isIn(["http", "https"]), "http", eq("tcp"), "tcp", "unknown")
);

// cost: cost.costOf(verifiedAccessEndpointItems)
export const verifiedAccessEndpointItems = (endpoint) => [
  {
    name: "application",
    hour: ["VerifiedAccessEndpoint", toApplication(endpoint)],
  },
];

const MONTH_SECONDS = 730 * 3600;

// Billed once, when it runs
// cost: cost.costOf(networkAnalysisItems)
export const networkAnalysisItems = () => [
  {
    name: "analysis",
    month: ["NetworkInsightsAnalysis"],
    minimumSeconds: MONTH_SECONDS,
  },
];

// The advanced tier, the default one, bills each active address of the operating regions.
// cost: cost.costOf(ipamItems)
export const ipamItems = switchCase(
  eq(get("Tier"), "free"),
  [],
  [{ name: "active addresses", hour: ["Unknown"] }]
);

const toMask = ({ NetmaskLength, Cidr = "" }) =>
  Number(NetmaskLength ?? Cidr.split("/")[1]);

const publicAddressItem = (cidr) => ({
  name: "public addresses",
  hour: ["IpamPublicAddress"],
  quantity: 2 ** (32 - toMask(cidr)),
});

const isAmazonPool = pipe(
  dependencyProperties("ipamPool"),
  and(
    eq(get("PublicIpSource"), "amazon"),
    eq(get("AddressFamily", "ipv4"), "ipv4")
  )
);

// Only the public addresses that AWS provides are billed.
// cost: cost.costWith(ipamPoolCidrItems)
export const ipamPoolCidrItems = switchCase(
  isAmazonPool,
  () => all([publicAddressItem]),
  () => () => []
);

// What the transit gateways, the VPN and the VPC endpoints cost: AWS bills each partial hour as a full one
// https://aws.amazon.com/transit-gateway/pricing
// https://aws.amazon.com/vpn/pricing
// https://aws.amazon.com/privatelink/pricing
import {
  all,
  applyTo,
  eq,
  flatten,
  get,
  isEmpty,
  isIn,
  pipe,
  size,
  switchCase,
} from "riocuru";

const findDependency = (name) =>
  pipe(get("dependencies"), applyTo(), get(name));

// cost: cost.costOf(attachmentItems)
export const attachmentItems = () => [
  { name: "attachment", hour: ["TransitGatewayAttachment"] },
];

const hasOneOwner = eq(
  get("RequesterTgwInfo.OwnerId"),
  get("AccepterTgwInfo.OwnerId")
);

// The owner of each of the two gateways pays an attachment.
export const peeringItems = (properties) => [
  {
    name: "attachments",
    hour: ["TransitGatewayAttachment"],
    quantity: pipe(properties, switchCase(hasOneOwner, 2, 1)),
  },
];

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

const toSubnetCount = pipe(
  findDependency("subnets"),
  switchCase(isEmpty, NaN, size)
);

// An interface endpoint has a network interface in each of its subnets.
const endpointItem = ({ type, quantity }) => ({
  name: "endpoint",
  hour: ["VpcEndpoint", type],
  quantity,
});

// cost: cost.costWith(interfaceEndpointItems), for the endpoints of the other services
export const interfaceEndpointItems = (context) => () => [
  endpointItem({ type: "Interface", quantity: toSubnetCount(context) }),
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
      (type) => [endpointItem({ type, quantity: toSubnetCount(context) })],
      (type) => [endpointItem({ type, quantity: 1 })]
    )
  );

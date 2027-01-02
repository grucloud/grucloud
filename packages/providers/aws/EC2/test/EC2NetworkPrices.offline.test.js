import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createOpenSearchSpecs from "../../OpenSearch/OpenSearchSpec.js";
import createServerlessSpecs from "../../OpenSearchServerless/OpenSearchServerlessSpec.js";
import createRedshiftSpecs from "../../Redshift/RedshiftSpec.js";
import createRedshiftServerlessSpecs from "../../RedshiftServerless/RedshiftServerlessSpec.js";
import createSpecs from "../EC2Spec.js";

const { hour, month } = readPrices("EC2");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const attachment = hour.TransitGatewayAttachment * 730;
const connection = hour.VpnConnection.standard * 730;
const association = hour.ClientVpnAssociation * 730;
const interfaceEndpoint = hour.VpcEndpoint.Interface * 730;

const ANALYSIS = "NetworkInsightsAnalysis";

const publicCidr = {
  type: "IpamPoolCidr",
  dependencies: () => ({
    ipamPool: {
      getProperties: () => ({
        AddressFamily: "ipv4",
        PublicIpSource: "amazon",
      }),
    },
  }),
};

const SUBNETS = ["subnet-a", "subnet-b"];

const inSubnets = (subnets) => () => ({ vpc: "vpc", subnets });

const vpn = ({ dependencies, ...properties }) => ({
  type: "VpnConnection",
  properties,
  dependencies: () => dependencies,
});

const VPN_GATEWAY = { customerGateway: "cgw", vpnGateway: "vgw" };
const TRANSIT_GATEWAY = { customerGateway: "cgw", transitGateway: "tgw" };

const endpoint = ({ VpcEndpointType, subnets }) => ({
  type: "VpcEndpoint",
  properties: { VpcEndpointType },
  dependencies: inSubnets(subnets),
});

const peering = ({ requester, accepter }) => ({
  type: "TransitGatewayPeeringAttachment",
  properties: {
    RequesterTgwInfo: { OwnerId: requester },
    AccepterTgwInfo: { OwnerId: accepter },
  },
});

const config = { region: "us-east-1", accountId: () => "111111111111" };

describe("EC2NetworkPrices", () => {
  it("TransitGatewayVpcAttachment, whatever its subnets are", () => {
    assertPriced({
      type: "TransitGatewayVpcAttachment",
      dependencies: inSubnets(SUBNETS),
      expected: [attachment],
    });
  });

  it("the owner of each gateway of a peering pays an attachment", () => {
    assertPriced({
      ...peering({ requester: "111111111111", accepter: "111111111111" }),
      expected: [attachment * 2],
    });
    assertPriced({
      ...peering({ requester: "111111111111", accepter: "222222222222" }),
      expected: [attachment],
    });
  });

  it("VpnConnection, with its attachment to a transit gateway", () => {
    assertPriced({
      ...vpn({ dependencies: VPN_GATEWAY }),
      expected: [connection],
    });
    assertPriced({
      ...vpn({ dependencies: TRANSIT_GATEWAY }),
      expected: [connection, attachment],
    });
  });

  it("an accelerated VPN has two accelerators", () => {
    assertPriced({
      ...vpn({
        Options: { EnableAcceleration: true },
        dependencies: TRANSIT_GATEWAY,
      }),
      expected: [connection, hour.VpnAccelerator * 730 * 2, attachment],
    });
  });

  it("a large VPN, and one of a concentrator", () => {
    assertPriced({
      ...vpn({
        Options: { TunnelBandwidth: "large" },
        dependencies: TRANSIT_GATEWAY,
      }),
      expected: [hour.VpnConnection.large * 730, attachment],
    });
    assertPriced({
      ...vpn({
        VpnConcentratorId: "vcn-1",
        dependencies: { customerGateway: "cgw" },
      }),
      expected: [hour.VpnConnection.concentrator * 730],
    });
  });

  it("ClientVpnTargetNetwork", () => {
    assertPriced({ type: "ClientVpnTargetNetwork", expected: [association] });
  });

  it("VpcEndpoint, in each of its subnets", () => {
    assertPriced({
      ...endpoint({ VpcEndpointType: "Interface", subnets: SUBNETS }),
      expected: [interfaceEndpoint * 2],
    });
    assertPriced({
      ...endpoint({
        VpcEndpointType: "GatewayLoadBalancer",
        subnets: ["subnet-a"],
      }),
      expected: [hour.VpcEndpoint.GatewayLoadBalancer * 730],
    });
    assertPriced({
      ...endpoint({ VpcEndpointType: "Resource", subnets: SUBNETS }),
      expected: [hour.VpcEndpoint.Resource * 730],
    });
  });

  it("a gateway endpoint is free, the default type", () => {
    assertPriced({
      ...endpoint({ VpcEndpointType: "Gateway" }),
      expected: [],
    });
    assertPriced({ ...endpoint({}), expected: [] });
  });

  it("does not know an endpoint without subnets, nor the one of a service network", () => {
    assertMonthly({
      ...endpoint({ VpcEndpointType: "Interface" }),
      expected: [NaN],
    });
    assertMonthly({
      ...endpoint({ VpcEndpointType: "ServiceNetwork", subnets: SUBNETS }),
      expected: [NaN],
    });
  });

  it("bills a partial hour as a full one", () => {
    assertMinimum({
      ...endpoint({ VpcEndpointType: "Interface", subnets: SUBNETS }),
      expected: [hour.VpcEndpoint.Interface * 2],
    });
  });

  it("the endpoints of OpenSearch are in each of their subnets", () =>
    pipe(
      [createOpenSearchSpecs, createServerlessSpecs],
      forEach((createSpecs) =>
        costAssertions(createSpecs).assertPriced({
          type: "VpcEndpoint",
          dependencies: inSubnets(SUBNETS),
          expected: [interfaceEndpoint * 2],
        })
      )
    ));

  it("Redshift chooses one of the subnets for its endpoints", () =>
    pipe(
      [createRedshiftSpecs, createRedshiftServerlessSpecs],
      forEach((createSpecs) =>
        costAssertions(createSpecs).assertPriced({
          type: "EndpointAccess",
          dependencies: inSubnets(SUBNETS),
          expected: [interfaceEndpoint],
        })
      )
    ));

  it("TrafficMirrorSession", () => {
    assertPriced({
      type: "TrafficMirrorSession",
      expected: [hour.TrafficMirror * 730],
    });
  });

  it("the requester of a peering is this account by default", () => {
    assertPriced({
      ...peering({ accepter: "111111111111" }),
      config,
      expected: [attachment * 2],
    });
    assertPriced({
      ...peering({ accepter: "222222222222" }),
      config,
      expected: [attachment],
    });
    assertMonthly({ ...peering({}), config, expected: [NaN] });
  });

  it("VerifiedAccessEndpoint, by the protocol of its application", () => {
    assertPriced({
      type: "VerifiedAccessEndpoint",
      properties: { LoadBalancerOptions: { Protocol: "https" } },
      expected: [hour.VerifiedAccessEndpoint.http * 730],
    });
    assertPriced({
      type: "VerifiedAccessEndpoint",
      properties: { NetworkInterfaceOptions: { Protocol: "tcp" } },
      expected: [hour.VerifiedAccessEndpoint.tcp * 730],
    });
  });

  it("VerifiedAccessEndpoint, to a CIDR, or without its protocol", () => {
    assertPriced({
      type: "VerifiedAccessEndpoint",
      properties: { CidrOptions: { Cidr: "10.0.0.0/16" } },
      expected: [hour.VerifiedAccessEndpoint.tcp * 730],
    });
    assertMonthly({
      type: "VerifiedAccessEndpoint",
      properties: { LoadBalancerOptions: { Port: 80 } },
      expected: [NaN],
    });
  });

  it("bills a network analysis once", () => {
    assertPriced({ type: ANALYSIS, expected: [month.NetworkInsightsAnalysis] });
    assertMinimum({
      type: ANALYSIS,
      expected: [month.NetworkInsightsAnalysis],
    });
  });

  it("Ipam, free in its free tier only", () => {
    assertPriced({ type: "Ipam", properties: { Tier: "free" }, expected: [] });
    assertMonthly({ type: "Ipam", expected: [NaN] });
  });

  it("IpamPoolCidr, for the public addresses of AWS", () => {
    assertPriced({
      ...publicCidr,
      properties: { NetmaskLength: 29 },
      expected: [hour.IpamPublicAddress * 730 * 8],
    });
    assertPriced({
      ...publicCidr,
      properties: { Cidr: "3.0.0.0/28" },
      expected: [hour.IpamPublicAddress * 730 * 16],
    });
  });

  it("the gateways, the routes and the peerings of VPC are free", () =>
    pipe(
      [
        "ClientVpnAuthorizationRule",
        "ClientVpnEndpoint",
        "CustomerGateway",
        "CoipPool",
        "DhcpOptions",
        "DhcpOptionsAssociation",
        "EgressOnlyInternetGateway",
        "IpamPool",
        "IpamPoolCidr",
        "IpamResourceDiscovery",
        "IpamResourceDiscoveryAssociation",
        "IpamScope",
        "LocalGatewayRouteTable",
        "ManagedPrefixList",
        "NetworkAcl",
        "NetworkInsightsAccessScope",
        "NetworkInsightsPath",
        "NetworkInterface",
        "PlacementGroup",
        "PublicIpv4Pool",
        "TrafficMirrorFilter",
        "TrafficMirrorTarget",
        "VerifiedAccessGroup",
        "VerifiedAccessInstance",
        "VerifiedAccessTrustProvider",
        "VpcIpv4CidrBlockAssociation",
        "TransitGateway",
        "TransitGatewayAttachment",
        "TransitGatewayRoute",
        "TransitGatewayRouteTable",
        "TransitGatewayRouteTableAssociation",
        "TransitGatewayRouteTablePropagation",
        "TransitGatewayVpnAttachment",
        "VpcEndpointService",
        "VpcPeeringConnection",
        "VpcPeeringConnectionAccepter",
        "VpnConnectionRoute",
        "VpnGateway",
        "VpnGatewayAttachment",
        "VpnGatewayRoutePropagation",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});

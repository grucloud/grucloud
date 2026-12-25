import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  flatten,
  get,
  map,
  omit,
  pick,
  pipe,
  pluck,
  tap,
  when,
} from "riocuru";
import { omitIfEmpty, replaceWithName } from "@grucloud/core/Common.js";
import { isOurMinion } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

import { EC2Instance } from "./EC2Instance.js";
import { compareEC2 } from "./EC2Common.js";

import { EC2ClientVpnEndpoint } from "./EC2ClientVpnEndpoint.js";
import { EC2ClientVpnTargetNetwork } from "./EC2ClientVpnTargetNetwork.js";
import { EC2ClientVpnAuthorizationRule } from "./EC2ClientVpnAuthorizationRule.js";
import { EC2CoipPool } from "./EC2CoipPool.js";
import { EC2CustomerGateway } from "./EC2CustomerGateway.js";
import { EC2DhcpOptions } from "./EC2DhcpOptions.js";
import { EC2DhcpOptionsAssociation } from "./EC2DhcpOptionsAssociation.js";
import { EC2EgressOnlyInternetGateway } from "./EC2EgressOnlyInternetGateway.js";
import { EC2Fleet } from "./EC2Fleet.js";
import { EC2InternetGateway } from "./EC2InternetGateway.js";
import { EC2InternetGatewayAttachment } from "./EC2InternetGatewayAttachment.js";
import { EC2KeyPair } from "./EC2KeyPair.js";

import { EC2LaunchTemplate } from "./EC2LaunchTemplate.js";
//const { EC2LocalGatewayRoute } = require("./EC2LocalGatewayRoute");

import { EC2LocalGatewayRouteTable } from "./EC2LocalGatewayRouteTable.js";
import { EC2NatGateway } from "./EC2NatGateway.js";
import { EC2Ipam } from "./EC2Ipam.js";
import { EC2IpamScope } from "./EC2IpamScope.js";
import { EC2IpamPool } from "./EC2IpamPool.js";
import { EC2IpamPoolCidr } from "./EC2IpamPoolCidr.js";
import { EC2IpamResourceDiscovery } from "./EC2IpamResourceDiscovery.js";
import { EC2IpamResourceDiscoveryAssociation } from "./EC2IpamResourceDiscoveryAssociation.js";

import { EC2PublicIpv4Pool } from "./EC2PublicIpv4Pool.js";
import { EC2RouteTable } from "./EC2RouteTable.js";
import { EC2RouteTableAssociation } from "./EC2RouteTableAssociation.js";
import { EC2Route } from "./EC2Route.js";
import { EC2Subnet } from "./EC2Subnet.js";
import { EC2TrafficMirrorFilter } from "./EC2TrafficMirrorFilter.js";
// const { EC2TrafficMirrorFilterRule } = require("./EC2TrafficMirrorFilterRule");
import { EC2TrafficMirrorSession } from "./EC2TrafficMirrorSession.js";
import { EC2TrafficMirrorTarget } from "./EC2TrafficMirrorTarget.js";

import { EC2SecurityGroup } from "./EC2SecurityGroup.js";
import {
  EC2SecurityGroupRuleIngress,
  EC2SecurityGroupRuleEgress,
} from "./EC2SecurityGroupRule.js";
import { EC2ElasticIpAddress } from "./EC2ElasticIpAddress.js";
import { EC2ElasticIpAddressAssociation } from "./EC2ElasticIpAddressAssociation.js";
import { EC2FlowLogs } from "./EC2FlowLogs.js";
import { EC2ManagedPrefixList } from "./EC2ManagedPrefixList.js";
import { EC2NetworkInterface } from "./EC2NetworkInterface.js";
import { EC2NetworkPerformanceMetricSubscription } from "./EC2NetworkPerformanceMetricSubscription.js";
import { EC2NetworkAcl } from "./EC2NetworkAcl.js";
import { EC2NetworkInsightsAccessScope } from "./EC2NetworkInsightsAccessScope.js";
import { EC2NetworkInsightsAnalysis } from "./EC2NetworkInsightsAnalysis.js";
import { EC2NetworkInsightsPath } from "./EC2NetworkInsightsPath.js";
import { EC2VpcIpv4CidrBlockAssociation } from "./EC2VpcIpv4CidrBlockAssociation.js";
import { EC2VpcPeeringConnection } from "./EC2VpcPeeringConnection.js";
import { EC2PlacementGroup } from "./EC2PlacementGroup.js";
import { EC2VpcPeeringConnectionAccepter } from "./EC2VpcPeeringConnectionAccepter.js";
import { EC2TransitGateway } from "./EC2TransitGateway.js";
import { EC2TransitGatewayAttachment } from "./EC2TransitGatewayAttachment.js";
import { EC2TransitGatewayVpcAttachment } from "./EC2TransitGatewayVpcAttachment.js";
import { EC2TransitGatewayVpnAttachment } from "./EC2TransitGatewayVpnAttachment.js";
import { EC2TransitGatewayPeeringAttachment } from "./EC2TransitGatewayPeeringAttachment.js";
import { EC2TransitGatewayRoute } from "./EC2TransitGatewayRoute.js";
import { EC2TransitGatewayRouteTable } from "./EC2TransitGatewayRouteTable.js";
import { EC2TransitGatewayRouteTableAssociation } from "./EC2TransitGatewayRouteTableAssociation.js";
import { EC2TransitGatewayRouteTablePropagation } from "./EC2TransitGatewayRouteTablePropagation.js";

import { EC2VerifiedAccessEndpoint } from "./EC2VerifiedAccessEndpoint.js";
import { EC2VerifiedAccessGroup } from "./EC2VerifiedAccessGroup.js";
import { EC2VerifiedAccessInstance } from "./EC2VerifiedAccessInstance.js";
import { EC2VerifiedAccessTrustProvider } from "./EC2VerifiedAccessTrustProvider.js";

import { EC2Volume } from "./EC2Volume.js";
import { EC2VolumeAttachment } from "./EC2VolumeAttachment.js";
import { EC2Vpc } from "./EC2Vpc.js";
import { EC2VpcEndpoint } from "./EC2VpcEndpoint.js";
import { EC2VpcEndpointService } from "./EC2VpcEndpointService.js";
import { EC2VpnGateway } from "./EC2VpnGateway.js";
import { EC2VpnGatewayAttachment } from "./EC2VpnGatewayAttachment.js";
import { EC2VpnGatewayRoutePropagation } from "./EC2VpnGatewayRoutePropagation.js";
import { EC2VpnConnection } from "./EC2VpnConnection.js";
import { EC2VpnConnectionRoute } from "./EC2VpnConnectionRoute.js";

const GROUP = "EC2";

export default pipe(
  () => [
    createAwsService(EC2ClientVpnAuthorizationRule({ compare: compareEC2 })),
    createAwsService(EC2ClientVpnEndpoint({ compare: compareEC2 })),
    createAwsService(EC2ClientVpnTargetNetwork({ compare: compareEC2 })),
    createAwsService(EC2CoipPool({ compare: compareEC2 })),
    createAwsService(EC2CustomerGateway({ compare: compareEC2 })),
    createAwsService(EC2DhcpOptions({ compare: compareEC2 })),
    createAwsService(EC2DhcpOptionsAssociation({ compare: compareEC2 })),
    createAwsService(EC2EgressOnlyInternetGateway({})),
    createAwsService(EC2ElasticIpAddress({ compare: compareEC2 })),
    createAwsService(EC2ElasticIpAddressAssociation({ compare: compareEC2 })),
    createAwsService(EC2Fleet({ compare: compareEC2 })),
    createAwsService(EC2FlowLogs({ compare: compareEC2 })),
    createAwsService(EC2Instance({ compare: compareEC2 })),
    createAwsService(EC2InternetGateway({ compare: compareEC2 })),
    createAwsService(EC2InternetGatewayAttachment({})),
    createAwsService(EC2Ipam({ compare: compareEC2 })),
    createAwsService(EC2IpamPool({ compare: compareEC2 })),
    createAwsService(EC2IpamPoolCidr({ compare: compareEC2 })),
    createAwsService(EC2IpamResourceDiscovery({ compare: compareEC2 })),
    createAwsService(
      EC2IpamResourceDiscoveryAssociation({ compare: compareEC2 })
    ),
    createAwsService(EC2IpamScope({ compare: compareEC2 })),
    createAwsService(EC2KeyPair({ compare: compareEC2 })),
    //createAwsService(EC2LocalGatewayRoute({ compare: compareEC2 })),
    {
      type: "LaunchTemplate",
      Client: EC2LaunchTemplate,
      compare: compareEC2({
        filterTarget: () => pipe(omit(["LaunchTemplateData"])),
        filterLive: () =>
          pipe(
            omit([
              "LaunchTemplateId",
              "VersionNumber",
              "CreateTime",
              "CreatedBy",
              "DefaultVersion",
              "DefaultVersionNumber",
              "LatestVersionNumber",
              "LaunchTemplateData", //TODO
            ])
          ),
      }),
      propertiesDefault: {
        LaunchTemplateData: { EbsOptimized: false },
      },
      filterLive: ({ lives, providerConfig }) =>
        pipe(
          pick(["LaunchTemplateData"]),
          assign({
            LaunchTemplateData: pipe(
              get("LaunchTemplateData"),
              omitIfEmpty([
                "BlockDeviceMappings",
                "ElasticGpuSpecifications",
                "ElasticInferenceAccelerators",
                "SecurityGroups",
                "LicenseSpecifications",
                "TagSpecifications",
              ]),
              omit([
                "SecurityGroupIds",
                "ImageId",
                "IamInstanceProfile",
                "KeyName",
              ]),
              when(
                get("NetworkInterfaces"),
                assign({
                  NetworkInterfaces: pipe(
                    get("NetworkInterfaces"),
                    map(
                      pipe(
                        when(
                          get("Groups"),
                          assign({
                            Groups: pipe(
                              get("Groups"),
                              map(
                                replaceWithName({
                                  groupType: "EC2::SecurityGroup",
                                  path: "id",
                                  providerConfig,
                                  lives,
                                })
                              )
                            ),
                          })
                        ),
                        when(
                          get("SubnetId"),
                          assign({
                            SubnetId: pipe(
                              get("SubnetId"),
                              replaceWithName({
                                groupType: "EC2::Subnet",
                                path: "id",
                                providerConfig,
                                lives,
                              })
                            ),
                          })
                        )
                      )
                    )
                  ),
                })
              )
            ),
          })
        ),
      dependencies: {
        subnets: {
          type: "Subnet",
          group: "EC2",
          list: true,
          dependencyIds: ({ lives, config }) =>
            pipe(
              get("LaunchTemplateData.NetworkInterfaces", []),
              pluck("SubnetId")
            ),
        },
        keyPair: {
          type: "KeyPair",
          group: "EC2",
          dependencyId: ({ lives, config }) =>
            pipe(
              get("LaunchTemplateData.KeyName"),
              lives.getByName({
                type: "KeyPair",
                group: "EC2",
                providerName: config.providerName,
              }),
              get("id")
            ),
        },
        iamInstanceProfile: {
          type: "InstanceProfile",
          group: "IAM",
          dependencyIds:
            ({ lives, config }) =>
            (live) =>
              [
                pipe(
                  () => live,
                  get("LaunchTemplateData.IamInstanceProfile.Arn")
                )(),
                pipe(
                  () => live,
                  get("LaunchTemplateData.IamInstanceProfile.Name"),
                  lives.getByName({
                    type: "InstanceProfile",
                    group: "IAM",
                    providerName: config.providerName,
                  }),
                  get("id")
                )(),
              ],
        },
        securityGroups: {
          type: "SecurityGroup",
          group: "EC2",
          list: true,
          dependencyIds: ({ lives, config }) =>
            pipe(
              all({
                fromMain: get("LaunchTemplateData.SecurityGroupIds"),
                fromInterfaces: pipe(
                  get("LaunchTemplateData.NetworkInterfaces"),
                  pluck("Groups"),
                  flatten
                ),
              }),
              ({ fromMain = [], fromInterfaces = [] }) => [
                ...fromMain,
                ...fromInterfaces,
              ]
            ),
        },
        placementGroup: {
          type: "PlacementGroup",
          group: "EC2",
          dependencyId: ({ lives, config }) =>
            pipe(
              get("LaunchTemplateData.Placement.GroupName"),
              lives.getByName({
                type: "PlacementGroup",
                group: "EC2",
                providerName: config.providerName,
              }),
              get("id")
            ),
        },
      },
    },
    createAwsService(EC2LocalGatewayRouteTable({ compare: compareEC2 })),
    createAwsService(EC2ManagedPrefixList({ compare: compareEC2 })),
    createAwsService(EC2NatGateway({})),
    {
      type: "NetworkAcl",
      Client: EC2NetworkAcl,
      listOnly: true,
      ignoreResource: () => pipe(() => true),
      dependencies: {
        vpc: { type: "Vpc", group: "EC2", dependencyId: () => get("VpcId") },
        subnets: {
          type: "Subnet",
          group: "EC2",
          excludeDefaultDependencies: true,
          dependencyIds: () => pipe(get("Associations"), pluck("SubnetId")),
        },
      },
    },
    createAwsService(EC2NetworkInsightsAccessScope({ compare: compareEC2 })),
    createAwsService(EC2NetworkInsightsAnalysis({ compare: compareEC2 })),
    createAwsService(EC2NetworkInsightsPath({ compare: compareEC2 })),
    createAwsService(EC2NetworkInterface({ compare: compareEC2 })),
    createAwsService(
      EC2NetworkPerformanceMetricSubscription({ compare: compareEC2 })
    ),
    createAwsService(EC2PlacementGroup({ compare: compareEC2 })),
    createAwsService(EC2PublicIpv4Pool({ compare: compareEC2 })),
    createAwsService(EC2Route({ compare: compareEC2 })),
    createAwsService(EC2RouteTable({ compare: compareEC2 })),
    createAwsService(EC2RouteTableAssociation({ compare: compareEC2 })),
    createAwsService(EC2SecurityGroup({ compare: compareEC2 })),
    createAwsService(EC2SecurityGroupRuleIngress({ compare: compareEC2 })),
    createAwsService(EC2SecurityGroupRuleEgress({ compare: compareEC2 })),
    createAwsService(EC2Subnet({ compare: compareEC2 })),

    createAwsService(EC2TrafficMirrorFilter({ compare: compareEC2 })),
    // createAwsService(EC2TrafficMirrorFilterRule({ compare: compareEC2 })),
    createAwsService(EC2TrafficMirrorSession({ compare: compareEC2 })),
    createAwsService(EC2TrafficMirrorTarget({ compare: compareEC2 })),

    createAwsService(EC2TransitGateway({ compare: compareEC2 })),
    createAwsService(EC2TransitGatewayAttachment({ compare: compareEC2 })),
    createAwsService(
      EC2TransitGatewayPeeringAttachment({ compare: compareEC2 })
    ),
    createAwsService(EC2TransitGatewayRoute({ compare: compareEC2 })),
    createAwsService(EC2TransitGatewayRouteTable({ compare: compareEC2 })),
    createAwsService(
      EC2TransitGatewayRouteTableAssociation({ compare: compareEC2 })
    ),
    createAwsService(
      EC2TransitGatewayRouteTablePropagation({ compare: compareEC2 })
    ),
    createAwsService(EC2TransitGatewayVpcAttachment({ compare: compareEC2 })),
    createAwsService(EC2TransitGatewayVpnAttachment({ compare: compareEC2 })),

    createAwsService(EC2VerifiedAccessEndpoint({ compare: compareEC2 })),
    createAwsService(EC2VerifiedAccessGroup({ compare: compareEC2 })),
    createAwsService(EC2VerifiedAccessInstance({ compare: compareEC2 })),
    createAwsService(EC2VerifiedAccessTrustProvider({ compare: compareEC2 })),

    createAwsService(EC2Volume({ compare: compareEC2 })),
    createAwsService(EC2VolumeAttachment({ compare: compareEC2 })),
    createAwsService(EC2Vpc({ compare: compareEC2 })),
    createAwsService(EC2VpcEndpoint({ compare: compareEC2 })),
    createAwsService(EC2VpcEndpointService({ compare: compareEC2 })),
    createAwsService(EC2VpcIpv4CidrBlockAssociation({ compare: compareEC2 })),
    createAwsService(EC2VpcPeeringConnection({ compare: compareEC2 })),
    createAwsService(EC2VpcPeeringConnectionAccepter({ compare: compareEC2 })),
    createAwsService(EC2VpnConnection({ compare: compareEC2 })),
    createAwsService(EC2VpnConnectionRoute({ compare: compareEC2 })),
    createAwsService(EC2VpnGateway({ compare: compareEC2 })),
    createAwsService(EC2VpnGatewayAttachment({ compare: compareEC2 })),
    createAwsService(EC2VpnGatewayRoutePropagation({ compare: compareEC2 })),
  ],
  map(defaultsDeep({ group: GROUP, compare: compareEC2({}), isOurMinion }))
);

import assert from "node:assert";
import {
  dropLast,
  append,
  assign,
  defaultsDeep,
  eq,
  evolve,
  filter,
  filterOut,
  find,
  first,
  get,
  includes,
  isEmpty,
  map,
  omit,
  or,
  pick,
  pipe,
  pluck,
  prepend,
  switchCase,
  tap,
  unless,
  when,
  startsWith,
  isNotEmpty,
} from "riocuru";

import { omitIfEmpty, replaceWithName } from "@grucloud/core/Common.js";
import { hasDependency } from "@grucloud/core/generatorUtils.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import {
  isOurMinion,
  compareAws,
  replaceAccountAndRegion,
  replaceRegion,
} from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { Route53CidrCollection } from "./Route53CidrCollection.js";

import {
  Route53HostedZone,
  findDnsServers,
  findNsRecordByName,
} from "./Route53HostedZone.js";

import { Route53DelegationSet } from "./Route53DelegationSet.js";
import { Route53DNSSEC } from "./Route53DNSSEC.js";
import { Route53HealthCheck } from "./Route53HealthCheck.js";
import { Route53KeySigningKey } from "./Route53KeySigningKey.js";
import { Route53QueryLog } from "./Route53QueryLog.js";

import {
  Route53Record,
  compareRoute53Record,
  Route53RecordDependencies,
} from "./Route53Record.js";
import { Route53TrafficPolicy } from "./Route53TrafficPolicy.js";
import { Route53TrafficPolicyInstance } from "./Route53TrafficPolicyInstance.js";
import { Route53VpcAssociationAuthorization } from "./Route53VpcAssociationAuthorization.js";
import { Route53ZoneVpcAssociation } from "./Route53ZoneVpcAssociation.js";
import { hostedZoneItems } from "./Route53Cost.js";

const GROUP = "Route53";

const compare = compareAws({});
const cost = createCost(import.meta.dirname);

const omitHostedZoneConfigComment = pipe(
  omitIfEmpty(["HostedZoneConfig.Comment"]),
  omitIfEmpty(["HostedZoneConfig"])
);

const dependenciesRecord = [
  { groupType: "AppRunner::Service", path: "ServiceUrl" },
  { groupType: "EC2::ElasticIpAddress", path: "PublicIp" },
  { groupType: "EC2::VerifiedAccessEndpoint", path: "EndpointDomain" },
];

const findRecordByValue =
  ({ resourceRecord, lives }) =>
  ({ groupType, path }) =>
    pipe(
      tap((params) => {
        assert(resourceRecord);
        assert(groupType);
        assert(path);
      }),
      () => lives,
      filter(eq(get("groupType"), groupType)),

      find(eq(get(`live.${path}`), resourceRecord.Value))
    )();

const getPathlive = (resource) =>
  `live.${pipe(
    () => dependenciesRecord,
    find(eq(get("groupType"), resource.groupType)),
    get("path"),
    tap((path) => {
      assert(path);
    })
  )()}`;

const assignResourceRecords = ({ lives, providerConfig }) =>
  pipe(
    get("ResourceRecords"),
    map((resourceRecord) =>
      pipe(
        () => dependenciesRecord,
        map(findRecordByValue({ resourceRecord, lives })),
        find(isNotEmpty),
        switchCase(
          isEmpty,
          () => resourceRecord,
          (resource) =>
            pipe(
              () => resourceRecord,
              tap((params) => {
                assert(resource.groupType);
              }),
              evolve({
                Value: replaceWithName({
                  groupType: resource.groupType,
                  path: getPathlive(resource),
                  pathLive: getPathlive(resource),
                  providerConfig,
                  lives,
                }),
              })
            )()
        )
      )()
    )
  );

const createResource = pipe(
  withReadOnlyFields(import.meta.dirname),
  createAwsService
);

export default pipe(
  () => [
    createResource(Route53CidrCollection({ compare, cost })),
    //createResource(Route53CidrLocation({ compare, cost })),
    createResource(Route53DelegationSet({ compare, cost })),
    createResource(Route53DNSSEC({ compare, cost })),
    createResource(Route53HealthCheck({ compare, cost })),
    {
      type: "HostedZone",
      cost: cost.costOf(hostedZoneItems),
      dependencies: {
        delegationSet: {
          type: "DelegationSet",
          group: "Route53",
          dependencyId: ({ lives, config }) => pipe(get("DelegationSet.Id")),
        },
        domain: {
          type: "Domain",
          group: "Route53Domains",
          dependencyId:
            ({ lives, config }) =>
            (live) =>
              pipe(
                lives.getByType({
                  type: "Domain",
                  group: "Route53Domains",
                  providerName: config.providerNames,
                }),
                find(
                  pipe(get("live.DomainName"), (DomainName) =>
                    pipe(live, get("Name"), dropLast(1), includes(DomainName))
                  )
                ),
                get("id")
              )(),
        },
        hostedZone: {
          type: "HostedZone",
          group: "Route53",
          ignoreOnDestroy: true,
          dependencyId:
            ({ lives, config }) =>
            (live) =>
              pipe(
                lives.getByType({
                  type: "HostedZone",
                  group: "Route53",
                  providerName: config.providerNames,
                }),
                filterOut(eq(get("live.Name"), live.Name)),
                filter(
                  pipe(
                    get("live.RecordSet"),
                    findNsRecordByName(live.Name),
                    get("ResourceRecords"),
                    first,
                    get("Value"),
                    (dnsServer) =>
                      pipe(live, findDnsServers, includes(dnsServer))
                  )
                ),
                pluck("id")
              )(),
        },
        vpc: {
          type: "Vpc",
          group: "EC2",
          parent: true,
          dependencyId: ({ lives, config }) =>
            pipe(get("VpcAssociations"), first, get("VPCId")),
        },
      },
      omitProperties: ["Arn", "DelegationSetId"],
      Client: Route53HostedZone,
      compare: compare({
        filterAll: () =>
          pipe(pick(["HostedZoneConfig.Comment"]), omitHostedZoneConfigComment),
      }),
      inferName: () => get("Name"),
      filterLive: ({ lives, providerConfig }) =>
        pipe(
          pick(["Name", "HostedZoneConfig.Comment"]),
          omitHostedZoneConfigComment,
          evolve({
            Name: replaceRegion({ lives, providerConfig }),
          })
        ),
    },
    createResource(Route53KeySigningKey({ compare, cost })),
    createResource(Route53QueryLog({ compare, cost })),
    {
      type: "Record",
      cost: cost.free,
      dependencies: {
        hostedZone: {
          type: "HostedZone",
          group: "Route53",
          parent: true,
          dependencyId: ({ lives, config }) => get("HostedZoneId"),
        },
        healthCheck: {
          type: "healthCheck",
          group: "Route53",
          dependencyId: ({ lives, config }) => get("HealthCheckId"),
        },
        ...Route53RecordDependencies,
      },
      Client: Route53Record,
      isOurMinion: () => true,
      compare: compareRoute53Record,
      omitProperties: ["HostedZoneId"],
      inferName:
        ({ dependenciesSpec }) =>
        (properties) =>
          pipe(
            () => dependenciesSpec,
            tap(() => {
              assert(dependenciesSpec);
            }),
            switchCase(
              get("appRunnerCustomDomain"),
              pipe(
                get("appRunnerCustomDomain", "noName"),
                prepend("AppRunner::CustomDomain::CNAME::")
              ),
              get("appRunnerCustomDomain2"),
              pipe(
                get("appRunnerCustomDomain2", "noName"),
                prepend("AppRunner::CustomDomain2::CNAME::")
              ),
              get("appRunnerService"),
              pipe(
                get("appRunnerService", "noName"),
                prepend("AppRunner::Service::CNAME::")
              ),
              get("verifiedAccessEndpoint"),
              pipe(
                () =>
                  `EC2::VerifiedAccessEndpoint::${properties.Type}::${properties.Name}`
              ),
              get("vpcEndpoint"),
              pipe(
                () => `EC2::VpcEndpoint::${properties.Type}::${properties.Name}`
              ),
              get("elasticIpAddress"),
              pipe(
                get("elasticIpAddress", "noName"),
                prepend("EC2::ElasticIpAddress::A::")
              ),
              get("certificate"),
              pipe(get("certificate"), prepend(`ACM::Certificate::CNAME::`)),
              get("userPoolDomain"),
              pipe(
                get("userPoolDomain"),
                prepend("CognitoIdentityServiceProvider::UserPoolDomain::A::")
              ),
              get("loadBalancer"),
              pipe(
                get("loadBalancer"),
                prepend("ElasticLoadBalancingV2::LoadBalancer::A::")
              ),
              get("distribution"),
              pipe(
                get("distribution"),
                prepend("CloudFront::Distribution::A::")
              ),
              get("apiGatewayV2DomainName"),
              pipe(
                get("apiGatewayV2DomainName"),
                prepend("ApiGatewayV2::DomainName::A::")
              ),
              get("transferServer"),
              pipe(get("transferServer"), prepend("Transfer::Server::CNAME::")),
              () => `${properties.Type}::${properties.Name}`
            ),
            prepend(`record::`),
            when(
              () => properties.SetIdentifier,
              append(`::${properties.SetIdentifier}`)
            )
          )(),
      filterLive: ({ lives, providerConfig }) =>
        pipe(
          unless(
            pipe(get("AliasTarget.DNSName", ""), startsWith("s3-website")),
            omit(["AliasTarget.DNSName", "AliasTarget.HostedZoneId"])
          ),
          assign({
            Name: pipe(
              get("Name"),
              replaceAccountAndRegion({ lives, providerConfig })
            ),
            ResourceRecords: assignResourceRecords({ lives, providerConfig }),
          }),
          omitIfEmpty(["ResourceRecords"])
        ),
      hasNoProperty: ({ lives, resource }) =>
        pipe(
          () => resource,
          or(
            //hasDependency({ type: "LoadBalancer", group: "ElasticLoadBalancingV2" }),
            hasDependency({ type: "CustomDomain", group: "AppRunner" }),
            hasDependency({ type: "Certificate", group: "ACM" }),
            hasDependency({ type: "Distribution", group: "CloudFront" }),
            hasDependency({ type: "DomainName", group: "ApiGatewayV2" }),
            hasDependency({ type: "Server", group: "Transfer" }),
            hasDependency({
              type: "UserPoolDomain",
              group: "CognitoIdentityServiceProvider",
            })
          )
        )(),
      //TODO remove ?
      ignoreResource: () => get("cannotBeDeleted"),
    },
    createResource(Route53TrafficPolicy({ compare, cost })),
    createResource(Route53TrafficPolicyInstance({ compare, cost })),
    createResource(Route53ZoneVpcAssociation({ compare, cost })),
    createResource(Route53VpcAssociationAuthorization({ compare, cost })),
  ],
  map(defaultsDeep({ group: GROUP, compare: compare({}), isOurMinion }))
);

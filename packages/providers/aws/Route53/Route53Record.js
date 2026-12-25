import assert from "node:assert";

import {
  all,
  and,
  append,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filterOut,
  find,
  first,
  flatMap,
  get,
  identity,
  includes,
  isDeepEqual,
  isEmpty,
  isIn,
  map,
  not,
  omit,
  or,
  pick,
  pipe,
  pluck,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  values,
  when,
} from "riocuru";
import { compareAws, findFirstName } from "../AwsCommon.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "Route53Record" });
import { tos } from "@grucloud/core/tos.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { filterEmptyResourceRecords } from "./Route53Utils.js";
import { createRoute53, buildRecordName } from "./Route53Common.js";

const omitFieldRecord = omit(["HostedZoneId", "namespace"]);

const liveToResourceSet = pipe(omitFieldRecord, filterEmptyResourceRecords);

const managedByOther = () =>
  pipe(
    or(
      pipe(get("Type"), isIn(["SOA", "NS"])),
      pipe(get("Name"), callProp("endsWith", ".aoss.amazonaws.com."))
    )
  );

const findId = () => pipe(buildRecordName);

const getHostedZone = ({
  resource: { name, dependencies },
  lives,
  resolvedDependencies,
}) =>
  pipe(
    tap(() => {
      assert(dependencies);
      assert(lives);
    }),
    () => dependencies(),
    get("hostedZone"),
    switchCase(
      isEmpty,
      pipe(
        () => ({
          code: 422,
          message: `resource record '${name}' is missing the hostedZone dependency'`,
        }),
        (err) => Promise.reject(err)
      ),
      callProp("getLive", { lives, resolvedDependencies })
    )
  )();

const removeLastCharacter = callProp("slice", 0, -1);
export { removeLastCharacter };

const Route53RecordDependencies = {
  appRunnerCustomDomain: {
    type: "CustomDomain",
    group: "AppRunner",
    parent: true,
    parentForName: true,
    dependencyId:
      ({ lives, config }) =>
      (live) =>
        pipe(
          tap((params) => {
            assert(live.Name);
          }),
          lives.getByType({
            type: "CustomDomain",
            group: "AppRunner",
            providerName: config.providerName,
          }),
          find(
            and(
              eq(get("live.CertificateValidationRecords[0].Name"), live.Name),
              () => pipe(live, eq(get("Type"), "CNAME"))
            )
          ),
          pick(["id", "name"])
        )(),
  },
  appRunnerCustomDomain2: {
    type: "CustomDomain",
    typeDisplay: "2",
    group: "AppRunner",
    parent: true,
    parentForName: true,
    dependencyId:
      ({ lives, config }) =>
      (live) =>
        pipe(
          lives.getByType({
            type: "CustomDomain",
            group: "AppRunner",
            providerName: config.providerName,
          }),
          find(
            and(
              eq(get("live.CertificateValidationRecords[1].Name"), live.Name),
              () => pipe(live, eq(get("Type"), "CNAME"))
            )
          ),
          pick(["id", "name"])
        )(),
  },
  appRunnerService: {
    type: "Service",
    group: "AppRunner",
    parent: true,
    parentForName: true,
    dependencyId: ({ lives, config }) =>
      pipe(
        switchCase(
          eq(get("Type"), "CNAME"),
          pipe(get("ResourceRecords", []), pluck("Value"), (Values) =>
            pipe(
              lives.getByType({
                type: "Service",
                group: "AppRunner",
                providerName: config.providerName,
              }),
              find(pipe(get("live.ServiceUrl"), isIn(Values))),
              pick(["id", "name"])
            )()
          ),
          undefined
        )
      ),
  },
  elasticIpAddress: {
    type: "ElasticIpAddress",
    group: "EC2",
    parent: true,
    parentForName: true,
    dependencyId: ({ lives, config }) =>
      pipe(
        get("ResourceRecords"),
        map(({ Value }) =>
          pipe(
            lives.getByType({
              type: "ElasticIpAddress",
              group: "EC2",
              providerName: config.providerName,
            }),
            find(eq(get("live.PublicIp"), Value)),
            pick(["id", "name"])
          )()
        ),
        filterOut(isEmpty),
        first
      ),
  },
  loadBalancer: {
    type: "LoadBalancer",
    group: "ElasticLoadBalancingV2",
    parent: true,
    parentForName: true,
    dependencyId: ({ lives, config }) =>
      pipe(get("AliasTarget.DNSName", ""), removeLastCharacter, (DNSName) =>
        pipe(
          lives.getByType({
            type: "LoadBalancer",
            group: "ElasticLoadBalancingV2",
            providerName: config.providerName,
          }),
          find(pipe(get("live.DNSName"), isIn(DNSName))),
          pick(["id", "name"])
        )()
      ),
  },
  certificate: {
    type: "Certificate",
    group: "ACM",
    parent: true,
    parentForName: true,
    dependencyId:
      ({ lives, config }) =>
      (live) =>
        pipe(
          lives.getByType({
            type: "Certificate",
            group: "ACM",
            providerName: config.providerName,
          }),
          find(
            and(
              eq(
                get("live.DomainValidationOptions[0].ResourceRecord.Name"),
                pipe(live, get("Name"))
              ),
              () => pipe(live, eq(get("Type"), "CNAME"))
            )
          ),
          pick(["id", "name"])
        )(),
  },
  distribution: {
    type: "Distribution",
    group: "CloudFront",
    parent: true,
    parentForName: true,
    dependencyId: ({ lives, config }) =>
      pipe(get("AliasTarget.DNSName", ""), removeLastCharacter, (DNSName) =>
        pipe(
          lives.getByType({
            type: "Distribution",
            group: "CloudFront",
            providerName: config.providerName,
          }),
          find(eq(get("live.DomainName"), DNSName)),
          pick(["id", "name"])
        )()
      ),
  },
  userPoolDomain: {
    type: "UserPoolDomain",
    group: "CognitoIdentityServiceProvider",
    parent: true,
    parentForName: true,
    dependencyId: ({ lives, config }) =>
      pipe(get("AliasTarget.DNSName", ""), removeLastCharacter, (DNSName) =>
        pipe(
          lives.getByType({
            type: "UserPoolDomain",
            group: "CognitoIdentityServiceProvider",
            providerName: config.providerName,
          }),
          find(({ live }) =>
            pipe(
              () => DNSName,
              //TODO
              includes(live.CloudFrontDistribution)
            )()
          ),
          pick(["id", "name"])
        )()
      ),
  },
  apiGatewayV2DomainName: {
    type: "DomainName",
    group: "ApiGatewayV2",
    parent: true,
    parentForName: true,
    dependencyId: ({ lives, config }) =>
      pipe(get("AliasTarget.DNSName", ""), removeLastCharacter, (DNSName) =>
        pipe(
          lives.getByType({
            type: "DomainName",
            group: "ApiGatewayV2",
            providerName: config.providerName,
          }),
          find(
            eq(
              get("live.DomainNameConfigurations[0].ApiGatewayDomainName"),
              DNSName
            )
          ),
          pick(["id", "name"])
        )()
      ),
  },
  transferServer: {
    type: "Server",
    group: "Transfer",
    parent: true,
    parentForName: true,
    dependencyId:
      ({ lives, config }) =>
      ({ ResourceRecords }) =>
        pipe(
          lives.getByType({
            type: "Server",
            group: "Transfer",
            providerName: config.providerName,
          }),
          find(
            pipe(get("live"), ({ ServerId }) =>
              pipe(
                () => ResourceRecords,
                some(pipe(get("Value"), callProp("startsWith", ServerId)))
              )
            )
          ),
          pick(["id", "name"])
        )(),
  },
  verifiedAccessEndpoint: {
    type: "VerifiedAccessEndpoint",
    group: "EC2",
    parent: true,
    parentForName: true,
    dependencyId: ({ lives, config }) =>
      pipe(
        switchCase(
          eq(get("Type"), "CNAME"),
          pipe(get("ResourceRecords", []), pluck("Value"), (Values) =>
            pipe(
              lives.getByType({
                type: "VerifiedAccessEndpoint",
                group: "EC2",
                providerName: config.providerName,
              }),
              find(pipe(get("live.EndpointDomain"), isIn(Values))),
              pick(["id", "name"])
            )()
          ),
          undefined
        )
      ),
  },
  vpcEndpoint: {
    type: "VpcEndpoint",
    group: "EC2",
    parent: true,
    parentForName: true,
    dependencyId: ({ lives, config }) =>
      pipe(get("AliasTarget.DNSName", ""), removeLastCharacter, (DNSName) =>
        pipe(
          lives.getByType({
            type: "VpcEndpoint",
            group: "EC2",
            providerName: config.providerName,
          }),
          find(({ live: endpointLive }) =>
            pipe(
              () => DNSName,
              includes(pipe(() => endpointLive, get("DnsEntries[0].DnsName"))())
            )()
          ),
          pick(["id", "name"])
        )()
      ),
  },
};

export { Route53RecordDependencies };

const route53RecordProviderName = get("config.providerName");

const route53RecordRoute53 = ({ config }) => createRoute53()(config);

const route53RecordFindNameInDependencies =
  ({ lives, config }) =>
  (live) =>
    pipe(
      () => Route53RecordDependencies,
      values,

      //TODO
      map(({ type, typeDisplay, group, dependencyId }) =>
        pipe(
          () => live,
          dependencyId({ lives, config }),
          (id) => ({ type, group, id, typeDisplay })
        )()
      ),

      find(pipe(get("id"), not(isEmpty))),
      unless(
        isEmpty,
        pipe(
          tap(({ id }) => {
            assert(id);
          }),
          switchCase(
            pipe(get("type"), isIn(["VpcEndpoint", "VerifiedAccessEndpoint"])),
            ({ group, type }) =>
              `record::${group}::${type}::${live.Type}::${live.Name}`,
            pipe(
              ({ group, type, typeDisplay = "", id }) =>
                `record::${group}::${type}${typeDisplay}::${live.Type}::${id.name}`,
              when(() => live.SetIdentifier, append(`::${live.SetIdentifier}`))
            )
          )
        )
      )
    )();

const route53RecordFindName =
  ({ findNameInDependencies }) =>
  ({ lives, config }) =>
    findFirstName([
      findNameInDependencies({ lives, config }),
      findId({ lives, config }),
    ]);

const route53RecordFindNamespace = () => get("namespace", "");

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#listHostedZones-property
const route53RecordGetList =
  ({ providerName }) =>
  ({ lives }) =>
    pipe(
      tap(() => {
        logger.info(`getList record`);
        assert(lives);
      }),
      lives.getByType({ providerName, type: "HostedZone", group: "Route53" }),
      flatMap((hostedZone) =>
        pipe(
          () => hostedZone,
          get("live.RecordSet"),
          map(assign({ HostedZoneId: () => hostedZone.id }))
        )()
      )
    )();

const route53RecordGetByName =
  ({ configDefault, config }) =>
  ({ name, properties, dependencies, lives, resolvedDependencies = {} }) =>
    pipe(
      tap(() => {
        logger.info(`getByName ${name}`);
        assert(dependencies, "dependencies");
      }),

      all({
        name,
        properties: pipe(
          () => ({ getId: () => undefined, config }),
          properties
        ),
        dependencies: resolvedDependencies,
      }),
      configDefault,

      buildRecordName,
      (targetRecordName) =>
        pipe(
          tap(() => {
            logger.debug(`getByName recordName ${targetRecordName}`);
          }),
          () => ({
            resource: { dependencies, name },
            lives,
            resolvedDependencies,
          }),
          getHostedZone,
          tap((params) => {
            assert(targetRecordName);
          }),
          get("RecordSet"),

          find(pipe(buildRecordName, callProp("startsWith", targetRecordName)))
        )()
    )();

const route53RecordCreate =
  ({ route53 }) =>
  ({ name, payload = {}, resolvedDependencies: { hostedZone } }) =>
    pipe(
      tap(() => {
        assert(name);
        assert(payload);
        assert(!payload.message);
        assert(hostedZone);
        logger.info(`create record: ${name}`);
        logger.debug(
          `create record: ${name}, ${tos(payload)}, ${tos({
            hostedZone,
          })}`
        );
      }),
      () => payload,
      (ResourceRecordSet) => ({
        Action: "CREATE",
        ResourceRecordSet,
      }),
      (Change) => ({
        HostedZoneId: hostedZone.live.Id,
        ChangeBatch: {
          Changes: [Change],
        },
      }),
      route53().changeResourceRecordSets,
      tap((result) => {
        logger.info(`record created: ${name}`);
      })
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#deleteHostedZone-property
const route53RecordDestroy =
  ({ route53 }) =>
  ({ name, live, lives }) =>
    pipe(
      tap(() => {
        logger.info(`destroy Route53Record ${name}, ${tos({ live })}`);
        assert(name, "destroy name");
        //assert(resource, "resource");
        assert(lives);
        assert(live);
      }),
      () => live,
      switchCase(
        not(isEmpty),
        tryCatch(
          pipe(
            (live) => ({
              HostedZoneId: live.HostedZoneId,
              ChangeBatch: {
                Changes: [
                  {
                    Action: "DELETE",
                    ResourceRecordSet: liveToResourceSet(live),
                  },
                ],
              },
            }),
            route53().changeResourceRecordSets
          ),
          (error) =>
            pipe(
              tap(() => {
                logger.error(
                  `error destroy Route53Record ${error}, live: ${tos(live)}`
                );
              }),
              () => error,
              switchCase(
                pipe(get("message"), includes("but it was not found")),
                undefined,
                () => Promise.reject(error)
              )
            )()
        ),
        () => {
          logger.error(`no live record for ${name}`);
        }
      ),
      tap((result) => {
        logger.debug(`destroyed Route53Record, ${JSON.stringify({ name })}`);
      })
    )();

const route53RecordUpdate =
  ({ route53 }) =>
  ({ name, payload, live, diff, resolvedDependencies: { hostedZone } }) =>
    pipe(
      tap(() => {
        logger.debug(
          `update ${name}, payload: ${tos(payload)}, live: ${tos(
            live
          )}, diff: ${tos(diff)}`
        );
        assert(hostedZone, "missing the hostedZone dependency.");
        assert(hostedZone.live.Id, "hostedZone.live.Id");
      }),
      all({ createSet: payload, deleteSet: () => liveToResourceSet(live) }),
      switchCase(
        ({ createSet, deleteSet }) => isDeepEqual(createSet)(deleteSet),
        () => {
          logger.info(`update route53 ${name}, same create and delete`);
        },
        pipe(
          ({ createSet, deleteSet }) => ({
            HostedZoneId: hostedZone.live.Id,
            ChangeBatch: {
              Changes: [
                {
                  Action: "DELETE",
                  ResourceRecordSet: deleteSet,
                },
                {
                  Action: "CREATE",
                  ResourceRecordSet: createSet,
                },
              ],
            },
          }),
          route53().changeResourceRecordSets
        )
      )
    )();

const route53RecordAppRunnerCustomDomainRecord = ({ appRunnerCustomDomain }) =>
  pipe(
    () => appRunnerCustomDomain,
    unless(
      isEmpty,
      all({
        Name: () =>
          getField(
            appRunnerCustomDomain,
            "CertificateValidationRecords[0].Name"
          ),
        ResourceRecords: () => [
          {
            Value: getField(
              appRunnerCustomDomain,
              "CertificateValidationRecords[0].Value"
            ),
          },
        ],
        TTL: 300,
        Type: "CNAME",
      })
    )
  )();

const route53RecordAppRunnerCustomDomain2Record = ({
  appRunnerCustomDomain2,
}) =>
  pipe(
    () => appRunnerCustomDomain2,
    unless(
      isEmpty,
      all({
        Name: () =>
          getField(
            appRunnerCustomDomain2,
            "CertificateValidationRecords[1].Name"
          ),
        ResourceRecords: () => [
          {
            Value: getField(
              appRunnerCustomDomain2,
              "CertificateValidationRecords[1].Value"
            ),
          },
        ],
        TTL: 300,
        Type: "CNAME",
      })
    )
  )();

const route53RecordCertificateRecord = ({ certificate }) =>
  pipe(
    () => certificate,
    unless(
      isEmpty,
      all({
        Name: () =>
          getField(
            certificate,
            "DomainValidationOptions[0].ResourceRecord.Name"
          ),
        ResourceRecords: () => [
          {
            Value: getField(
              certificate,
              "DomainValidationOptions[0].ResourceRecord.Value"
            ),
          },
        ],
        TTL: 300,
        Type: "CNAME",
      })
    )
  )();

const route53RecordLoadBalancerRecord = ({ loadBalancer, hostedZone }) =>
  pipe(
    () => loadBalancer,
    unless(isEmpty, () => ({
      Name: hostedZone.config.Name,
      Type: "A",
      AliasTarget: {
        HostedZoneId: getField(loadBalancer, "CanonicalHostedZoneId"),
        DNSName: `dualstack.${getField(loadBalancer, "DNSName")}.`,
        EvaluateTargetHealth: true,
      },
    }))
  )();

const route53RecordApiGatewayV2Record = ({
  apiGatewayV2DomainName,
  hostedZone,
}) =>
  pipe(
    () => apiGatewayV2DomainName,
    unless(isEmpty, () => ({
      Name: hostedZone.config.Name,
      Type: "A",
      AliasTarget: {
        HostedZoneId: getField(
          apiGatewayV2DomainName,
          "DomainNameConfigurations[0].HostedZoneId"
        ),
        DNSName: `${getField(
          apiGatewayV2DomainName,
          "DomainNameConfigurations[0].ApiGatewayDomainName"
        )}.`,
        EvaluateTargetHealth: false,
      },
    }))
  )();

const route53RecordDistributionRecord = ({ distribution, hostedZone }) =>
  pipe(
    () => distribution,
    unless(isEmpty, () => ({
      Name: hostedZone.config.Name,
      Type: "A",
      AliasTarget: {
        HostedZoneId: "Z2FDTNDATAQYW2",
        DNSName: `${getField(distribution, "DomainName")}.`,
        EvaluateTargetHealth: false,
      },
    }))
  )();

const route53RecordTransferServerRecord = ({
  transferServer,
  hostedZone,
  config,
}) =>
  pipe(
    () => transferServer,
    unless(isEmpty, () => ({
      Name: pipe(
        () => transferServer,
        get("live.Tags", []),
        find(eq(get("Key"), "transfer:customHostname")),
        get("Value"),
        unless(isEmpty, append("."))
      )(),
      Type: "CNAME",
      TTL: 300,
      ResourceRecords: [
        {
          Value: `${getField(transferServer, "ServerId")}.server.transfer.${
            config.region
          }.amazonaws.com`,
        },
      ],
    }))
  )();

const route53RecordUserPoolDomainRecord = ({ userPoolDomain, hostedZone }) =>
  pipe(
    () => userPoolDomain,
    unless(isEmpty, () => ({
      Name: `${getField(userPoolDomain, "Domain")}.`,
      Type: "A",
      AliasTarget: {
        HostedZoneId: "Z2FDTNDATAQYW2",
        DNSName: `${getField(userPoolDomain, "CloudFrontDistribution")}.`,
        EvaluateTargetHealth: false,
      },
    }))
  )();

const route53RecordVpcEndpointRecord = ({ vpcEndpoint, hostedZone }) =>
  pipe(
    () => vpcEndpoint,
    unless(isEmpty, () => ({
      Type: "A",
      AliasTarget: {
        DNSName: `${getField(vpcEndpoint, "DnsEntries[0].DnsName")}.`,
        HostedZoneId: getField(vpcEndpoint, "DnsEntries[0].HostedZoneId"),
        EvaluateTargetHealth: false,
      },
    }))
  )();

const route53RecordConfigDefault =
  ({
    appRunnerCustomDomainRecord,
    appRunnerCustomDomain2Record,
    certificateRecord,
    loadBalancerRecord,
    apiGatewayV2Record,
    distributionRecord,
    transferServerRecord,
    config,
    userPoolDomainRecord,
    vpcEndpointRecord,
  }) =>
  ({
    name,
    properties = {},
    dependencies: {
      appRunnerCustomDomain,
      appRunnerCustomDomain2,
      apiGatewayV2DomainName,
      certificate,
      distribution,
      healthCheck,
      hostedZone,
      loadBalancer,
      transferServer,
      userPoolDomain,
      vpcEndpoint,
    },
  }) =>
    pipe(
      () => properties,
      when(
        () => healthCheck,
        defaultsDeep({ HealthCheckId: getField(healthCheck, "Id") })
      ),
      defaultsDeep(appRunnerCustomDomainRecord({ appRunnerCustomDomain })),
      defaultsDeep(appRunnerCustomDomain2Record({ appRunnerCustomDomain2 })),
      defaultsDeep(certificateRecord({ certificate })),
      defaultsDeep(loadBalancerRecord({ loadBalancer, hostedZone })),
      defaultsDeep(apiGatewayV2Record({ apiGatewayV2DomainName, hostedZone })),
      defaultsDeep(distributionRecord({ distribution, hostedZone })),
      defaultsDeep(
        transferServerRecord({ transferServer, hostedZone, config })
      ),
      defaultsDeep(userPoolDomainRecord({ userPoolDomain, hostedZone })),
      defaultsDeep(vpcEndpointRecord({ vpcEndpoint })),
      defaultsDeep({ Name: name })
    )();

const route53RecordCannotBeDeleted = () =>
  pipe(
    get("Type"),
    tap((Type) => {
      assert(Type);
    }),
    isIn(["SOA", "NS"])
  );

const route53RecordIsOurMinion =
  ({ lives, config }) =>
  (live) =>
    pipe(
      () => live,
      tap((HostedZoneId) => {
        assert(HostedZoneId);
      }),
      get("HostedZoneId"),
      lives.getById({
        type: "HostedZone",
        group: "Route53",
        providerName: config.providerName,
      }),
      tap.if(isEmpty, () => {
        logger.error(`missing hostedZone ${live.HostedZoneId} in cache`);
      }),
      get("managedByUs")
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html
export const Route53Record = ({ spec, config }) =>
  pipe(
    {
      spec,
      config,
      findNameInDependencies: route53RecordFindNameInDependencies,
      findNamespace: route53RecordFindNamespace,
      appRunnerCustomDomainRecord: route53RecordAppRunnerCustomDomainRecord,
      appRunnerCustomDomain2Record: route53RecordAppRunnerCustomDomain2Record,
      certificateRecord: route53RecordCertificateRecord,
      loadBalancerRecord: route53RecordLoadBalancerRecord,
      apiGatewayV2Record: route53RecordApiGatewayV2Record,
      distributionRecord: route53RecordDistributionRecord,
      transferServerRecord: route53RecordTransferServerRecord,
      userPoolDomainRecord: route53RecordUserPoolDomainRecord,
      vpcEndpointRecord: route53RecordVpcEndpointRecord,
      cannotBeDeleted: route53RecordCannotBeDeleted,
      isOurMinion: route53RecordIsOurMinion,
    },
    assign({
      providerName: route53RecordProviderName,
      route53: route53RecordRoute53,
      findName: route53RecordFindName,
      configDefault: route53RecordConfigDefault,
    }),
    assign({
      getList: route53RecordGetList,
      getByName: route53RecordGetByName,
      create: route53RecordCreate,
      destroy: route53RecordDestroy,
      update: route53RecordUpdate,
    }),
    ({
      spec,
      findNamespace,
      getByName,
      findName,
      create,
      update,
      destroy,
      getList,
      configDefault,
      cannotBeDeleted,
      isOurMinion,
    }) => ({
      spec,
      findNamespace,
      findId,
      getByName,
      findName,
      create,
      update,
      destroy,
      getList,
      configDefault,
      managedByOther,
      cannotBeDeleted,
      isOurMinion,
    })
  );
export const compareRoute53Record = pipe(
  compareAws({ getTargetTags: () => [], getLiveTags: () => [] })({
    filterTarget: () => identity,
    //TODO remove
    filterAll: () =>
      pipe(
        tap((params) => {
          assert(true);
        })
      ),
  })
);

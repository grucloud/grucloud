import assert from "node:assert";
import {
  and,
  assign,
  callProp,
  defaultsDeep,
  differenceWith,
  eq,
  filter,
  find,
  flatMap,
  get,
  groupBy,
  includes,
  isDeepEqual,
  isEmpty,
  isIn,
  map,
  not,
  or,
  pick,
  pipe,
  pluck,
  some,
  tap,
  tryCatch,
  when,
} from "riocuru";

import { AwsClient } from "../AwsClient.js";
import util from "node:util";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "HostedZone" });
import { retryCall } from "@grucloud/core/Retry.js";
import { tos } from "@grucloud/core/tos.js";
import { getByNameCore, rejectAxiosError } from "@grucloud/core/Common.js";
import {
  buildTags,
  findNamespaceInTags,
  getNewCallerReference,
} from "../AwsCommon.js";

import { filterEmptyResourceRecords } from "./Route53Utils.js";
import {
  createRoute53,
  tagResource,
  untagResource,
  hostedZoneIdToResourceId,
} from "./Route53Common.js";
import { createRoute53Domains } from "../Route53Domains/Route53DomainCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

// https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html
// TODO make it generic
// parseInt("052",8) => 42
// String.fromCharCode(42) => *

const isCreatedByCloudMap = pipe(
  get("HostedZoneConfig.Comment", ""),
  callProp("startsWith", "Created by AWS Cloud Map namespace with ARN")
);

const managedByOther = () =>
  pipe(
    or(
      //
      pipe(get("Name"), callProp("endsWith", ".aoss.amazonaws.com.")),
      isCreatedByCloudMap
    )
  );

const cannotBeDeleted = () =>
  pipe(
    or(
      //
      isCreatedByCloudMap
    )
  );

const octalReplace = pipe(callProp("replaceAll", "\\052", "*"));

//Check for the final dot
const findName = () =>
  pipe(
    get("Name"),
    tap((Name) => {
      assert(Name);
    })
  );

const findId = () =>
  pipe(
    get("HostedZoneId"),
    tap((HostedZoneId) => {
      assert(HostedZoneId);
    })
  );

const pickId = pipe(
  pick(["Id"]),
  tap(({ Id }) => {
    assert(Id);
  })
);

const canDeleteRecord = (zoneName) =>
  not(and(pipe(get("Type"), isIn(["NS", "SOA"])), eq(get("Name"), zoneName)));

const findNsRecordByName = (name) =>
  find(and(eq(get("Name"), name), eq(get("Type"), "NS")));

export { findNsRecordByName };

const findDnsServers = (live) =>
  pipe(
    () => live.RecordSet,
    findNsRecordByName(live.Name),
    get("ResourceRecords"),
    pluck("Value")
  )();

export { findDnsServers };

const decorate =
  ({ endpoint, config }) =>
  ({ DelegationSet, HostedZone }) =>
    pipe(
      () => ({ ...HostedZone, DelegationSet }),
      tap(({ Id }) => {
        assert(Id);
      }),
      assign({ HostedZoneId: pipe(get("Id"), hostedZoneIdToResourceId) }),
      assign({
        RecordSet: pipe(
          pick(["HostedZoneId"]),
          endpoint().listResourceRecordSets,
          get("ResourceRecordSets"),
          map(
            pipe(
              assign({
                Name: pipe(get("Name"), octalReplace),
              }),
              when(
                get("AliasTarget"),
                assign({
                  AliasTarget: pipe(
                    get("AliasTarget"),
                    assign({
                      DNSName: pipe(get("DNSName"), octalReplace),
                    })
                  ),
                })
              )
            )
          )
        ),
        Tags: pipe(
          ({ HostedZoneId }) => ({
            ResourceId: HostedZoneId,
            ResourceType: "hostedzone",
          }),
          endpoint().listTagsForResource,
          get("ResourceTagSet.Tags")
        ),
      }),
      ({ Config, ...other }) => ({ ...other, HostedZoneConfig: Config }),
      // arn:aws:route53:::hostedzone/hosted-zone-id
      assign({
        Arn: pipe(
          tap(({ HostedZoneId }) => {
            assert(HostedZoneId);
          }),
          ({ HostedZoneId }) =>
            `arn:${config.partition}:route53:::hostedzone/${HostedZoneId}`
        ),
      })
    )();
const ResourceType = "hostedzone";

const hostedZoneGetById = ({ client }) =>
  client.getById({
    pickId,
    method: "getHostedZone",
    ignoreErrorCodes: ["NoSuchHostedZone"],
    decorate,
  });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#listHostedZones-property

const hostedZoneGetList = ({ client, getById, config }) =>
  client.getList({
    method: "listHostedZones",
    getParam: "HostedZones",
    decorate: () => pipe(getById({})),
    // When at least one of the hosted zone is private:
    //   Get the list of VPCs
    //   For each VPCs, call listHostedZonesByVPC to get the hosted zones associated to the VPC
    //   Group the list by hosted zones
    //   Assign the hosted zones with the vpc associations
    transformListPost:
      ({ lives, endpoint }) =>
      (hostedZones) =>
        pipe(
          () => hostedZones,
          when(
            some(get("HostedZoneConfig.PrivateZone")),
            pipe(
              lives.getByType({
                type: "Vpc",
                group: "EC2",
                providerName: config.providerName,
              }),
              callProp("sort", (a, b) => a.name.localeCompare(b.name)),
              pluck("live"),
              flatMap(({ VpcId /*Region */ }) =>
                pipe(
                  //TODO add region to the VPC, then
                  () => ({
                    VPCId: VpcId,
                    VPCRegion: config.region, // /*Region */
                  }),
                  endpoint().listHostedZonesByVPC,
                  get("HostedZoneSummaries"),
                  map(
                    defaultsDeep({
                      VPCId: VpcId /*, VPCRegion: config.region*/,
                    })
                  )
                )()
              ),
              groupBy("HostedZoneId"),
              (mapZone) =>
                pipe(
                  () => hostedZones,
                  map(
                    assign({
                      VpcAssociations: ({ HostedZoneId }) =>
                        pipe(
                          () => mapZone.get(HostedZoneId),
                          map(pick(["VPCId", "VPCRegion", "Owner"]))
                        )(),
                    })
                  )
                )()
            )
          )
        )(),
  });

const hostedZoneCreate =
  ({ route53, route53Domains, config }) =>
  ({ name, namespace, payload = {}, resolvedDependencies: { domain } }) =>
    pipe(
      tap(() => {
        assert(name);
        assert(payload);
        logger.info(`create hosted zone: ${name}, ${tos(payload)}`);
      }),
      () => payload,
      defaultsDeep({ CallerReference: getNewCallerReference() }),
      route53().createHostedZone,
      tap((result) => {
        logger.debug(`created hosted zone: ${name}, result: ${tos(result)}`);
      }),
      tap(
        pipe(
          get("HostedZone.Id"),
          tap((Id) => {
            assert(Id);
          }),
          hostedZoneIdToResourceId,
          (ResourceId) => ({
            ResourceId,
            AddTags: payload.Tags,
            ResourceType: "hostedzone",
          }),
          route53().changeTagsForResource
        )
      ),
      tap.if(
        and(
          () => domain,
          get("DelegationSet"),
          not(({ DelegationSet }) =>
            isEmpty(
              differenceWith(
                isDeepEqual,
                DelegationSet.NameServers
              )(domain.live.Nameservers.map(get("Name")))
            )
          )
        ),
        pipe(
          get("DelegationSet.NameServers"),
          tap((NameServers) => {
            logger.debug(
              `updateDomainNameservers ${tos(NameServers)}, old: ${tos(
                domain.live.Nameservers
              )}`
            );
          }),
          map((nameserver) => ({ Name: nameserver })),
          tryCatch(
            pipe(
              //https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Domains.html#updateDomainNameservers-property
              (Nameservers) => ({
                DomainName: domain.live.DomainName,
                Nameservers,
              }),
              route53Domains().updateDomainNameservers,
              tap(({ OperationId }) => {
                logger.debug(`updateDomainNameservers ${tos({ OperationId })}`);
              }),
              ({ OperationId }) =>
                retryCall({
                  name: `updateDomainNameservers: getOperationDetail OperationId: ${OperationId}`,
                  fn: pipe(
                    () => ({ OperationId }),
                    route53Domains().getOperationDetail,
                    tap((details) => {
                      logger.debug(
                        `updateDomainNameservers details: ${util.inspect(
                          details
                        )}`
                      );
                    }),
                    tap(({ Status, Message }) =>
                      pipe(
                        tap(() => {
                          logger.debug(
                            `updateDomainNameservers Status: ${Status}, Message: ${Message}`
                          );
                        }),
                        () => ["ERROR", "FAILED"],
                        tap.if(
                          includes(Status),
                          pipe(
                            tap(() => {
                              logger.error(
                                `Cannot updateDomainNameservers: ${Message}`
                              );
                            }),
                            () =>
                              Promise.reject(
                                Error(
                                  `Cannot updateDomainNameservers: ${Message}`
                                )
                              )
                          )
                        )
                      )()
                    )
                  ),
                  isExpectedResult: or(
                    pipe(get("Status"), isEmpty), //TODO SDK v3 does not have Status
                    pipe(eq(get("Status"), "SUCCESSFUL"))
                  ),
                  config,
                })
              // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Domains.html#getOperationDetail-property
            ),
            pipe(
              tap((error) => {
                logger.error(`updateDomainNameservers ${tos({ error })}`);
              }),
              (error) => Promise.reject(error)
            )
          )
        )
      ),
      tap((HostedZone) => {
        logger.debug(`created done`);
      })
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#deleteHostedZone-property

const hostedZoneDestroy = ({ client, getById, config }) =>
  client.destroy({
    pickId,
    preDestroy: ({ endpoint }) =>
      tap((live) =>
        pipe(
          () => live,
          ({ Id: HostedZoneId }) =>
            pipe(
              () => ({
                HostedZoneId,
              }),
              endpoint().listResourceRecordSets,
              get("ResourceRecordSets"),
              tap((ResourceRecordSet) => {
                logger.debug(`destroy ${tos(ResourceRecordSet)}`);
              }),
              filter(canDeleteRecord(live.Name)),
              map((ResourceRecordSet) => ({
                Action: "DELETE",
                ResourceRecordSet:
                  filterEmptyResourceRecords(ResourceRecordSet),
              })),

              tap.if(not(isEmpty), (Changes) =>
                endpoint().changeResourceRecordSets({
                  HostedZoneId,
                  ChangeBatch: {
                    Changes,
                  },
                })
              )
            )()
        )()
      ),
    method: "deleteHostedZone",
    getById,
    ignoreErrorCodes: ["NoSuchHostedZone"],
    config,
  });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#updateHostedZoneComment-property

const hostedZoneUpdate =
  ({ route53 }) =>
  ({ name, payload, live, diff }) =>
    pipe(
      tap(() => {
        logger.info(`update hosted zone ${name}, diff: ${tos(diff)}`);
        assert(name, "name");
        assert(live, "live");
        assert(diff, "diff");
        //assert(diff.needUpdate, "diff.needUpate");
        //assert(diff.deletions, "diff.deletions");
      }),
      () => diff,
      tap.if(
        get("liveDiff.updated.HostedZoneConfig.Comment"),
        pipe(
          tap((params) => {
            assert(live.Id);
          }),
          () => live,
          ({ HostedZoneId }) => ({
            Id: HostedZoneId,
            Comment: payload.HostedZoneConfig.Comment,
          }),
          tap((params) => {
            assert(params);
          }),
          route53().updateHostedZoneComment,
          tap((params) => {
            assert(params);
          })
        )
      ),
      tap.if(
        get("needUpdateRecordSet"),
        tryCatch(
          pipe(
            () =>
              pipe(
                diff,
                get("deletions"),
                map((ResourceRecordSet) => ({
                  Action: "DELETE",
                  ResourceRecordSet:
                    filterEmptyResourceRecords(ResourceRecordSet),
                }))
              ),
            tap((Changes) => {
              logger.debug(`update changes ${tos(Changes)}`);
            }),
            (Changes) =>
              route53().changeResourceRecordSets({
                HostedZoneId: live.Id,
                ChangeBatch: {
                  Changes,
                },
              }),
            tap(({ ChangeInfo }) => {
              logger.info(`updated ${name}, ChangeInfo: ${ChangeInfo}`);
            })
          ),
          //TODO axios here ?
          rejectAxiosError({ prefix: "update" })
        )
      )
    )();

const hostedZoneConfigDefault =
  ({ config }) =>
  ({
    name,
    properties: { Tags, ...otherProp },
    namespace,
    dependencies: { vpc, delegationSet },
    config,
  }) =>
    pipe(
      () => otherProp,
      defaultsDeep({
        Name: name,
        Tags: buildTags({
          name,
          namespace,
          config,
          UserTags: Tags,
        }),
      }),
      when(
        () => vpc,
        defaultsDeep({
          VPC: { VPCId: getField(vpc, "VpcId"), VPCRegion: config.region },
        })
      ),
      when(
        () => delegationSet,
        defaultsDeep({ DelegationSetId: getField(delegationSet, "Id") })
      )
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html
export const Route53HostedZone = ({ spec, config }) =>
  pipe(
    { spec, config },
    assign({
      route53: ({ config }) => createRoute53()(config),
      route53Domains: ({ config }) => createRoute53Domains()(config),
    }),
    assign({
      client: ({ spec, config, route53 }) =>
        AwsClient({ spec, config })(route53),
    }),
    assign({ getById: hostedZoneGetById }),
    assign({ getList: hostedZoneGetList }),
    (context) => ({
      spec,
      findId,
      getByName: getByNameCore({ getList: context.getList, findName }),
      findName,
      create: hostedZoneCreate(context),
      update: hostedZoneUpdate(context),
      destroy: hostedZoneDestroy(context),
      getList: context.getList,
      configDefault: hostedZoneConfigDefault(context),
      managedByOther,
      cannotBeDeleted,
      findNamespace: findNamespaceInTags,
      tagResource: tagResource({ ResourceType })({ endpoint: context.route53 }),
      untagResource: untagResource({ ResourceType })({
        endpoint: context.route53,
      }),
    })
  );

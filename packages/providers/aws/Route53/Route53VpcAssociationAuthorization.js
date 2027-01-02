import assert from "node:assert";
import {
  all,
  defaultsDeep,
  eq,
  find,
  get,
  isEmpty,
  isObject,
  map,
  objOf,
  pick,
  pipe,
  prepend,
  tap,
  unless,
  when,
} from "riocuru";
import { getField } from "@grucloud/core/ProviderCommon.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html
export const Route53VpcAssociationAuthorization = ({ compare, cost }) => ({
  type: "VpcAssociationAuthorization",
  cost: cost.free,
  package: "route-53",
  client: "Route53",
  inferName: ({ dependenciesSpec: { hostedZone, vpc } }) =>
    pipe(
      () => vpc,
      when(isObject, get("name")),
      prepend(`vpc-assoc-auth::${hostedZone}::`)
    ),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        () => live,
        all({
          vpcName: pipe(
            get("VPC.VPCId"),
            tap((id) => {
              assert(id);
            }),
            (id) =>
              pipe(
                () => id,
                lives.getById({
                  type: "Vpc",
                  group: "EC2",
                  providerName: config.providerName,
                }),
                get("name", id)
              )()
          ),
          hostedZoneName: pipe(
            get("HostedZoneId"),
            tap((id) => {
              assert(id);
            }),
            lives.getById({
              type: "HostedZone",
              group: "Route53",
              providerName: config.providerName,
            }),
            get("name")
          ),
        }),
        tap(({ vpcName, hostedZoneName }) => {
          assert(vpcName);
          assert(hostedZoneName);
        }),
        ({ hostedZoneName, vpcName }) =>
          `vpc-assoc-auth::${hostedZoneName}::${vpcName}`
      )(),
  findId: () =>
    pipe(({ HostedZoneId, VPC: { VPCId } }) => `${HostedZoneId}::${VPCId}`),
  omitProperties: ["HostedZoneId", "VPC"],
  compare: compare({
    filterTarget: () => pipe(() => ({})),
    filterLive: () => pipe(() => ({})),
  }),
  dependencies: {
    hostedZone: {
      type: "HostedZone",
      group: "Route53",
      parent: true,
      dependencyId: ({ lives, config }) => get("HostedZoneId"),
    },
    vpc: {
      type: "Vpc",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(get("VPC"), ({ VPCRegion, VPCId }) =>
          pipe(
            () => VPCId,
            lives.getById({ type: "Vpc", group: "EC2" }),
            pick(["id", "providerName"])
          )()
        ),
    },
  },

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#listVPCAssociationAuthorizations-property
  getList: ({ client, endpoint, config }) =>
    pipe(
      tap((params) => {
        assert(client);
        assert(endpoint);
        assert(config);
      }),
      () => ({
        parent: { type: "HostedZone", group: "Route53" },
        pickKey: pipe(pick(["HostedZoneId"])),
        method: "listVPCAssociationAuthorizations",
        decorate:
          ({ lives, parent }) =>
          ({ HostedZoneId, VPCs }) =>
            pipe(
              () => VPCs,

              map((VPC) => ({ HostedZoneId, VPC }))
            )(),
        config,
      }),
      client.getListWithParent
    )(),
  ignoreErrorCodes: ["NoSuchHostedZone", "VPCAssociationAuthorizationNotFound"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#createVPCAssociationAuthorization-property
  create: {
    method: "createVPCAssociationAuthorization",
    pickCreated: ({ payload }) =>
      pipe(
        tap((params) => {
          assert(true);
        })
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#deleteVPCAssociationAuthorization-property
  destroy: {
    method: "deleteVPCAssociationAuthorization",
    pickId: pipe(pick(["HostedZoneId", "VPC"])),
  },
  getByName:
    ({ getList, endpoint }) =>
    ({ name, resolvedDependencies: { hostedZone, vpc } }) =>
      pipe(
        () => hostedZone,
        get("live.Id"),
        objOf("HostedZoneId"),
        endpoint().listVPCAssociationAuthorizations,

        ({ HostedZoneId, VPCs }) =>
          pipe(
            () => VPCs,
            find(eq(get("VPCId"), vpc.live.VpcId)),

            unless(isEmpty, (VPC) => ({ HostedZoneId, VPC }))
          )()
      )(),
  configDefault: ({
    name,
    namespace,
    properties: { ...otheProps },
    dependencies: { hostedZone, vpc },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(hostedZone);
        assert(vpc);
      }),
      () => otheProps,
      defaultsDeep({
        HostedZoneId: getField(hostedZone, "HostedZoneId"),
        VPC: {
          VPCId: getField(vpc, "VpcId"),
          VPCRegion: pipe(vpc, get("resource.provider.config.region")),
        },
      })
    )(),
});

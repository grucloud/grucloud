import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, fork } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, isIn, callProp } = rubicoX;

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";

const toResolverQueryLogConfigAssociationId = pipe([
  tap(({ Id }) => {
    assert(Id);
  }),
  ({ Id, ...other }) => ({
    ResolverQueryLogConfigAssociationId: Id,
    ...other,
  }),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    toResolverQueryLogConfigAssociationId,
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html
export const Route53ResolverQueryLogConfigAssociation = () => ({
  type: "QueryLogConfigAssociation",
  package: "route53resolver",
  client: "Route53Resolver",
  propertiesDefault: {},
  omitProperties: [
    "ResolverQueryLogConfigAssociationId",
    "ResolverQueryLogConfigId",
    "ResourceId",
    "DestinationArn",
    "CreatorRequestId",
    "CreationTime",
    "Status",
    "Error",
    "ErrorMessage",
  ],
  inferName:
    ({ dependenciesSpec: { queryLogConfig, vpc } }) =>
    ({}) =>
      pipe([
        tap((params) => {
          assert(queryLogConfig);
          assert(vpc);
        }),
        () => `${queryLogConfig}::${vpc}`,
      ])(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe([
        () => live,
        fork({
          vpc: pipe([
            get("ResourceId"),
            lives.getById({
              type: "Vpc",
              group: "EC2",
              providerName: config.providerName,
            }),
            get("name", live.ResourceId),
          ]),
          queryLogConfig: pipe([
            get("ResolverQueryLogConfigId"),
            lives.getById({
              type: "QueryLogConfig",
              group: "Route53Resolver",
              providerName: config.providerName,
            }),
            get("name", live.ResolverQueryLogConfigId),
          ]),
        }),
        tap(({ queryLogConfig, vpc }) => {
          assert(queryLogConfig);
          assert(vpc);
        }),
        ({ queryLogConfig, vpc }) => `${queryLogConfig}::${vpc}`,
      ])(),
  findId: () =>
    pipe([
      get("ResolverQueryLogConfigAssociationId"),
      tap((ResolverQueryLogConfigAssociationId) => {
        assert(ResolverQueryLogConfigAssociationId);
      }),
    ]),
  dependencies: {
    queryLogConfig: {
      type: "QueryLogConfig",
      group: "Route53Resolver",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe([
          get("ResolverQueryLogConfigId"),
          tap((ResolverQueryLogConfigId) => {
            assert(ResolverQueryLogConfigId);
          }),
        ]),
    },
    vpc: {
      type: "Vpc",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe([
          get("ResourceId"),
          tap((ResourceId) => {
            assert(ResourceId);
          }),
        ]),
    },
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#getResolverQueryLogConfigAssociation-property
  getById: {
    method: "getResolverQueryLogConfigAssociation",
    getField: "ResolverQueryLogConfigAssociation",
    pickId: pipe([
      tap(({ ResolverQueryLogConfigAssociationId }) => {
        assert(ResolverQueryLogConfigAssociationId);
      }),
      pick(["ResolverQueryLogConfigAssociationId"]),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#listResolverQueryLogConfigs-property
  getList: {
    method: "listResolverQueryLogConfigAssociations",
    getParam: "ResolverQueryLogConfigAssociations",
    decorate: ({ getById }) =>
      pipe([toResolverQueryLogConfigAssociationId, getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#associateResolverQueryLogConfig-property
  create: {
    method: "associateResolverQueryLogConfig",
    pickCreated: ({ payload }) =>
      pipe([
        get("ResolverQueryLogConfigAssociation"),
        toResolverQueryLogConfigAssociationId,
      ]),
    isInstanceUp: pipe([get("Status"), isIn(["ACTIVE"])]),
    isInstanceError: pipe([get("Status"), isIn(["FAILED"])]),
    getErrorMessage: pipe([get("ErrorMessage", "FAILED")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#updateQueryLogConfig-property
  // No update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#disassociateResolverQueryLogConfig-property
  destroy: {
    method: "disassociateResolverQueryLogConfig",
    pickId: pipe([
      tap(({ ResolverQueryLogConfigId, ResourceId }) => {
        assert(ResolverQueryLogConfigId);
        assert(ResourceId);
      }),
      pick(["ResolverQueryLogConfigId", "ResourceId"]),
    ]),
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { queryLogConfig, vpc },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(queryLogConfig);
        assert(vpc);
      }),
      () => otherProps,
      defaultsDeep({
        ResolverQueryLogConfigId: getField(
          queryLogConfig,
          "ResolverQueryLogConfigId"
        ),
        ResourceId: getField(vpc, "VpcId"),
      }),
    ])(),
});

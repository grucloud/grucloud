import assert from "node:assert";
import rubico from "rubico";
const {
  tap,
  get,
  pipe,
  filter,
  not,
  eq,
  any,
  switchCase,
  pick,
  fork,
  flatMap,
} = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, find, last, callProp } = rubicoX;
import { retryCall } from "@grucloud/core/Retry.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { compareAws } from "../AwsCommon.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "RouteTableAssociationAssociation",
});

import {
  getResourceNameFromTag,
  findDefaultWithVpcDependency,
} from "./EC2Common.js";

const extractRouteTableName = pipe([callProp("split", "::"), last]);

const findId = () =>
  pipe([
    get("RouteTableAssociationId"),
    tap((id) => {
      assert(id);
    }),
  ]);

const isDefault = () => pipe([get("Main")]);

const findName =
  ({ lives, config }) =>
  (live) =>
    pipe([
      () => live,
      fork({
        routeTableName: pipe([
          get("RouteTableId"),
          lives.getById({
            providerName: config.providerName,
            type: "RouteTable",
            group: "EC2",
          }),
          get("name"),
          tap((name) => {
            assert(name);
          }),
        ]),
        subnetName: pipe([
          get("SubnetId"),
          lives.getById({
            providerName: config.providerName,
            type: "Subnet",
            group: "EC2",
          }),
          get("name"),
          tap((name) => {
            assert(name);
          }),
        ]),
      }),
      ({ routeTableName, subnetName }) =>
        `rt-assoc::${routeTableName}::${subnetName}`,
      tap((params) => {
        assert(true);
      }),
    ])();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2RouteTableAssociation = ({ compare }) => ({
  type: "RouteTableAssociation",
  package: "ec2",
  client: "EC2",
  inferName: ({ dependenciesSpec: { routeTable, subnet } }) =>
    pipe([
      tap(() => {
        assert(routeTable);
        assert(subnet);
      }),
      () => `rt-assoc::${routeTable}::${subnet}`,
    ]),
  findName,
  findId,
  ignoreErrorCodes: ["InvalidAssociationID.NotFound"],
  compare: compareAws({
    getTargetTags: () => [],
    getLiveTags: () => [],
  })({
    filterLive: () => pipe([pick(["RouteTableId", "SubnetId"])]),
  }),
  filterLive: () => pick([]),
  dependencies: {
    routeTable: {
      type: "RouteTable",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) => get("RouteTableId"),
    },
    subnet: {
      type: "Subnet",
      group: "EC2",
      parent: true,

      dependencyId: ({ lives, config }) => get("SubnetId"),
    },
  },
  isDefault,
  findDefault: findDefaultWithVpcDependency,
  managedByOther: isDefault,
  cannotBeDeleted: isDefault,
  getResourceName: () =>
    pipe([
      tap((params) => {
        assert(true);
      }),
      switchCase([
        pipe([get("Associations"), any(get("Main"))]),
        pipe([() => "rt-default"]),
        getResourceNameFromTag(),
      ]),
    ]),
  omitProperties: [
    "VpcId",
    "Associations",
    "PropagatingVgws",
    "RouteTableAssociationId",
    "OwnerId",
    "Routes",
  ],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeRouteTableAssociations-property
  // getById: {
  //   pickId: pipe([
  //     tap(({ RouteTableAssociationId }) => {
  //       assert(RouteTableAssociationId);
  //     }),
  //     ({ RouteTableAssociationId }) => ({
  //       RouteTableAssociationIds: [RouteTableAssociationId],
  //     }),
  //   ]),
  //   method: "describeRouteTableAssociations",
  //   getParam: "RouteTableAssociations",
  // },
  getList:
    ({}) =>
    ({ lives, config }) =>
      pipe([
        tap(() => {
          logger.info(`getList rt assoc`);
        }),
        lives.getByType({
          type: "RouteTable",
          group: "EC2",
          providerName: config.providerName,
        }),
        flatMap(pipe([get("live.Associations"), filter(not(get("Main")))])),
      ])(),
  create:
    ({ endpoint }) =>
    ({ payload, name, dependencies, lives, resolvedDependencies }) =>
      pipe([
        tap(() => {
          logger.info(
            `create associateRouteTable ${JSON.stringify({ payload })}`
          );
        }),
        () => payload,
        endpoint().associateRouteTable,
        tap((result) => {
          logger.debug(
            `created rt assoc ${JSON.stringify({ payload, result })}`
          );
        }),
        // Refresh the route table
        tap(() =>
          retryCall({
            name: `create rt assoc: ${name}`,
            fn: pipe([
              () => ({ lives, resolvedDependencies }),
              dependencies().routeTable.getLive,
              get("Associations"),
              find(eq(get("SubnetId"), payload.SubnetId)),
              eq(get("AssociationState.State"), "associated"),
            ]),
          })
        ),
        tap(() => {
          logger.info(`rt assoc updated ${JSON.stringify({ name })}`);
        }),
      ])(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteRouteTableAssociation-property
  destroy: {
    pickId: pipe([
      tap(({ RouteTableAssociationId }) => {
        assert(RouteTableAssociationId);
      }),
      ({ RouteTableAssociationId }) => ({
        AssociationId: RouteTableAssociationId,
      }),
    ]),
    method: "disassociateRouteTable",
    ignoreErrorCodes: ["InvalidAssociationID.NotFound"],
  },
  getByName:
    ({ endpoint }) =>
    ({ name, isDefault, resolvedDependencies }) =>
      pipe([
        tap((params) => {
          assert(resolvedDependencies);
        }),
        () => resolvedDependencies,
        switchCase([
          get("vpc"),
          get("vpc.live.VpcId"),
          get("routeTable"),
          get("routeTable.live.VpcId"),
          () => {
            assert(false, "no vpc or route table dependencies");
          },
        ]),
        tap((VpcId) => {
          assert(VpcId);
        }),
        fork({
          filterName: switchCase([
            () => isDefault,
            () => ({ Name: "association.main", Values: [true] }),
            () => ({ Name: "tag:Name", Values: [extractRouteTableName(name)] }),
          ]),
          filterVpc: (VpcId) => ({
            Name: "vpc-id",
            Values: [VpcId],
          }),
        }),
        ({ filterName, filterVpc }) => ({ Filters: [filterName, filterVpc] }),
        endpoint().describeRouteTables,
        get("RouteTables"),
        first,
      ])(),
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties = {},
    dependencies: { routeTable, subnet },
  }) =>
    pipe([
      tap(() => {
        assert(
          routeTable,
          "RouteTableAssociation is missing the dependency 'routeTable'"
        );
        assert(
          subnet,
          "RouteTableAssociation is missing the dependency 'subnet'"
        );
      }),
      () => properties,
      defaultsDeep({
        RouteTableId: getField(routeTable, "RouteTableId"),
        SubnetId: getField(subnet, "SubnetId"),
      }),
    ])(),
});

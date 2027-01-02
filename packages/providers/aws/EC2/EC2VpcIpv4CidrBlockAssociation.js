import {
  and,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  first,
  flatMap,
  get,
  isEmpty,
  map,
  not,
  pick,
  pipe,
  tap,
  when,
} from "riocuru";
import assert from "node:assert";

import { getField } from "@grucloud/core/ProviderCommon.js";

const findId = () =>
  pipe(
    get("AssociationId"),
    tap((id) => {
      assert(id);
    })
  );

const pickId = pipe(
  pick(["AssociationId"]),
  tap(({ AssociationId }) => {
    assert(AssociationId);
  })
);

const isDisassociated = eq(get("CidrBlockState.State"), "disassociated");

const decorate = ({ endpoint, lives, config, live }) =>
  pipe(
    tap((params) => {
      assert(lives);
      assert(live);
      assert(live.CidrBlock);
    }),
    get("CidrBlockAssociationSet"),
    filter(eq(get("CidrBlock"), live.CidrBlock)),
    // A range which was removed and added again is there twice
    (associations) =>
      pipe(
        associations,
        find(not(isDisassociated)),
        when(isEmpty, () => first(associations))
      )
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MyModule.html
export const EC2VpcIpv4CidrBlockAssociation = ({ compare, cost }) => ({
  type: "VpcIpv4CidrBlockAssociation",
  cost: cost.free,
  package: "ec2",
  client: "EC2",
  propertiesDefault: {},
  omitProperties: ["AssociationId", "CidrBlockState", "VpcId"],
  compare: compare({ filterAll: () => pipe(pick([])) }),
  dependencies: {
    vpc: {
      type: "Vpc",
      group: "EC2",
      parent: true,
      dependencyId: ({ lives, config }) => get("VpcId"),
    },
  },
  inferName: () =>
    pipe(
      get("CidrBlock"),
      tap((name) => {
        assert(name);
      })
    ),
  findName: () =>
    pipe(
      get("CidrBlock"),
      tap((name) => {
        assert(name);
      })
    ),
  findId,
  ignoreErrorCodes: ["InvalidVpcCidrBlockAssociationID.NotFound"],
  getById: {
    method: "describeVpcs",
    getField: "Vpcs",
    pickId: ({ VpcId }) => ({ VpcIds: [VpcId] }),
    decorate,
  },
  getList:
    ({ client, endpoint, getById, config }) =>
    ({ lives }) =>
      pipe(
        lives.getByType({
          type: "Vpc",
          group: "EC2",
          providerName: config.providerName,
        }),
        flatMap(
          pipe(get("live"), ({ CidrBlockAssociationSet, VpcId, CidrBlock }) =>
            pipe(
              tap((params) => {
                assert(CidrBlockAssociationSet);
                assert(VpcId);
                assert(CidrBlock);
              }),
              () => CidrBlockAssociationSet,
              filter(
                and(not(eq(get("CidrBlock"), CidrBlock)), not(isDisassociated))
              ),
              map(pipe(defaultsDeep({ VpcId })))
            )()
          )
        )
      )(),
  create: {
    method: "associateVpcCidrBlock",
    pickCreated: ({ payload }) => pipe(() => payload),
    // The subnets of this range cannot be created before
    isInstanceUp: eq(get("CidrBlockState.State"), "associated"),
  },
  destroy: {
    method: "disassociateVpcCidrBlock",
    pickId,
    isInstanceDown: isDisassociated,
    shouldRetryOnExceptionCodes: ["InvalidCidrBlock.InUse"],
  },
  getByName:
    ({ endpoint, getList }) =>
    ({ name, resolvedDependencies: { vpc } }) =>
      pipe(
        () => vpc,
        get("live.VpcId"),
        (VpcId) => ({ VpcIds: [VpcId] }),
        endpoint().describeVpcs,
        get("Vpcs"),
        first,
        get("CidrBlockAssociationSet"),
        filterOut(isDisassociated),
        find(eq(get("CidrBlock"), name))
      )(),
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { vpc },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(vpc);
      }),
      () => otherProps,
      defaultsDeep({
        VpcId: getField(vpc, "VpcId"),
      })
    )(),
});

import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";
import { findNameInTagsOrId } from "../AwsCommon.js";

import { tagResource, untagResource } from "./EC2Common.js";

const findId = () =>
  pipe([
    get("PoolId"),
    tap((id) => {
      assert(id);
    }),
  ]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2CoipPool = () => ({
  type: "CoipPool",
  package: "ec2",
  client: "EC2",
  propertiesDefault: {},
  omitProperties: [
    "PoolId",
    "PoolCidrs",
    "LocalGatewayRouteTableId",
    "PoolArn",
  ],
  findName: findNameInTagsOrId({ findId }),
  findId,
  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "InvalidParameterValue",
    // TODO remove
    "InvalidIpv4PoolCoipId.Malformed",
    "InvalidPoolID.Malformed",
  ],
  dependencies: {
    localGatewayRouteTable: {
      type: "LocalGatewayRouteTable",
      group: "EC2",
      dependencyId: ({ lives, config }) =>
        pipe([
          get("LocalGatewayRouteTableId"),
          tap((LocalGatewayRouteTableId) => {
            assert(LocalGatewayRouteTableId);
          }),
        ]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeCoipPools-property
  getById: {
    method: "describeCoipPools",
    getField: "CoipPools",
    pickId: pipe([
      tap(({ PoolId }) => {
        assert(PoolId);
      }),
      ({ PoolId }) => ({
        PoolIds: [PoolId],
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeCoipPools-property
  getList: {
    method: "describeCoipPools",
    getParam: "CoipPools",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createCoipPool-property
  create: {
    method: "createCoipPool",
    pickCreated: ({ payload }) => pipe([get("CoipPool")]),
  },
  // TODO No update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteCoipPool-property
  destroy: {
    method: "deleteCoipPool",
    pickId: pipe([
      tap(({ PoolId }) => {
        assert(PoolId);
      }),
      ({ PoolId }) => ({ CoipPoolId: PoolId }),
    ]),
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource, untagResource }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { localGatewayRouteTable },
    config,
  }) =>
    pipe([
      tap(() => {
        assert(localGatewayRouteTable);
      }),
      () => otherProps,
      defaultsDeep({
        LocalGatewayRouteTableId: getField(
          localGatewayRouteTable,
          "LocalGatewayRouteTableId"
        ),
        TagSpecifications: [
          {
            ResourceType: "coip-pool",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      }),
    ])(),
});
